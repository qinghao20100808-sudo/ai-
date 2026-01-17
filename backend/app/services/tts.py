import edge_tts
import uuid
import os
import asyncio
from fastapi import HTTPException
import re
import aiofiles

DATA_DIR = "data"

async def generate_audio_segment(text: str, voice: str, rate: str, volume: str, output_path: str):
    try:
        print(f"Generating audio segment: {output_path}...")
        communicate = edge_tts.Communicate(text, voice, rate=rate, volume=volume)
        await communicate.save(output_path)
        print(f"Segment generated: {output_path}")
    except Exception as e:
        print(f"TTS generation failed for segment {output_path}: {str(e)}")
        raise HTTPException(status_code=500, detail=f"TTS generation failed: {str(e)}")

def split_text(text: str, max_length: int = 1000) -> list[str]:
    """
    Splits text into chunks of at most max_length characters, trying to split at punctuation.
    """
    if not text:
        return []
    
    chunks = []
    current_chunk = ""
    
    # Split by sentence endings first to avoid cutting in the middle of a sentence if possible
    sentences = re.split(r'([。！？.!?\n])', text)
    
    # Re-assemble sentences
    real_sentences = []
    for i in range(0, len(sentences) - 1, 2):
        real_sentences.append(sentences[i] + sentences[i+1])
    if len(sentences) % 2 == 1:
        real_sentences.append(sentences[-1])

    for sentence in real_sentences:
        if len(current_chunk) + len(sentence) <= max_length:
            current_chunk += sentence
        else:
            # If a single sentence is too long, we must force split it
            if len(sentence) > max_length:
                if current_chunk:
                    chunks.append(current_chunk)
                    current_chunk = ""
                
                # Force split long sentence
                for i in range(0, len(sentence), max_length):
                    chunks.append(sentence[i:i+max_length])
            else:
                chunks.append(current_chunk)
                current_chunk = sentence
    
    if current_chunk:
        chunks.append(current_chunk)
        
    return chunks

async def text_to_speech(text: str, voice: str, rate: str, volume: str) -> str:
    if not text:
        raise HTTPException(status_code=400, detail="Text cannot be empty")

    file_id = str(uuid.uuid4())
    final_filename = f"{file_id}.mp3"
    final_path = os.path.join(DATA_DIR, final_filename)
    
    # Ensure data directory exists
    os.makedirs(DATA_DIR, exist_ok=True)

    chunks = split_text(text)
    temp_files = []

    try:
        # Generate audio for each chunk
        for i, chunk in enumerate(chunks):
            temp_filename = f"{file_id}_part_{i}.mp3"
            temp_path = os.path.join(DATA_DIR, temp_filename)
            await generate_audio_segment(chunk, voice, rate, volume, temp_path)
            temp_files.append(temp_path)

        # Merge audio files
        if not temp_files:
             raise HTTPException(status_code=500, detail="No audio segments generated")

        print(f"Merging {len(temp_files)} segments into {final_path}...")
        # Simple binary concatenation for MP3 files (no ffmpeg required)
        async with aiofiles.open(final_path, 'wb') as outfile:
            for temp_file in temp_files:
                async with aiofiles.open(temp_file, 'rb') as infile:
                    content = await infile.read()
                    await outfile.write(content)
        
        print(f"Merge complete: {final_filename}")
        return final_filename

    except Exception as e:
        print(f"Audio processing failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Audio processing failed: {str(e)}")
    finally:
        # Cleanup temp files
        for temp_file in temp_files:
            if os.path.exists(temp_file):
                try:
                    os.remove(temp_file)
                except Exception as cleanup_error:
                    print(f"Failed to remove temp file {temp_file}: {cleanup_error}")
