import sys
import os
import logging
import traceback

# Configure logging
logging.basicConfig(
    filename='backend_error.log',
    level=logging.ERROR,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

# Add current directory to sys.path to allow imports from app
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI, UploadFile, File, HTTPException, Body
from fastapi.responses import FileResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from app.services.extractor import extract_text
from app.services.tts import text_to_speech
import os
from pydantic import BaseModel

app = FastAPI()

# CORS Configuration
# In production with Nginx reverse proxy on same domain, this might not be strictly necessary 
# if Nginx handles it, but good for development or if frontend is separate.
# Set allow_origins to ["*"] for development, or specific domains for production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Configure this based on environment
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_DIR = "data"
os.makedirs(DATA_DIR, exist_ok=True)

class SpeakRequest(BaseModel):
    text: str
    voice: str = "zh-CN-XiaoxiaoNeural"
    rate: str = "+0%"
    volume: str = "+0%"

@app.post("/api/extract")
async def extract_endpoint(file: UploadFile = File(...)):
    # 20MB limit check is typically handled by Nginx or server config, 
    # but we can check content-length header if available or read chunks.
    # Here we rely on reading the file.
    # Note: Reading large files into memory can be an issue. 
    # For 20MB it's generally okay, but for larger files consider streaming.
    
    try:
        text = await extract_text(file)
        return {"text": text}
    except HTTPException as e:
        raise e
    except Exception as e:
        error_msg = f"Extraction failed: {str(e)}\n{traceback.format_exc()}"
        print(error_msg)
        logging.error(error_msg)
        raise HTTPException(status_code=500, detail=f"Extraction failed: {str(e)}")

@app.post("/api/speak")
async def speak_endpoint(request: SpeakRequest):
    try:
        filename = await text_to_speech(request.text, request.voice, request.rate, request.volume)
        return {"mp3_url": f"/files/{filename}"}
    except HTTPException as e:
        raise e
    except Exception as e:
        error_msg = f"Speak failed: {str(e)}\n{traceback.format_exc()}"
        print(error_msg)
        logging.error(error_msg)
        raise HTTPException(status_code=500, detail=f"Speak failed: {str(e)}")

@app.get("/files/{filename}")
async def get_file(filename: str):
    # Security check to prevent directory traversal
    base_path = os.path.abspath(DATA_DIR)
    file_path = os.path.abspath(os.path.join(DATA_DIR, filename))

    if os.path.commonpath([base_path, file_path]) != base_path:
        raise HTTPException(status_code=403, detail="Access denied")

    if os.path.exists(file_path) and os.path.isfile(file_path):
        return FileResponse(file_path)
    else:
        raise HTTPException(status_code=404, detail="File not found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
