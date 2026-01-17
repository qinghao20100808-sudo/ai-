import React, { useState, useCallback } from 'react';
import axios from 'axios'; // Import axios for error type checking
import FileUpload from './components/FileUpload';
import Controls from './components/Controls';
import { extractTextFromFile, generateSpeech } from './services/api';
import { TtsParams, VOICE_OPTIONS, RATE_OPTIONS, VOLUME_OPTIONS } from './types';

const App: React.FC = () => {
  // Application State
  const [file, setFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState<string>('');
  const [ttsParams, setTtsParams] = useState<TtsParams>({
    voice: VOICE_OPTIONS[0].value,
    rate: RATE_OPTIONS[2].value, // +0%
    volume: VOLUME_OPTIONS[1].value, // +0%
  });
  
  // UI State
  const [status, setStatus] = useState<'idle' | 'extracting' | 'extracted' | 'generating' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [audioUrl, setAudioUrl] = useState<string>('');

  // Helper to format error messages
  const getErrorMessage = (err: unknown, defaultMsg: string) => {
    if (axios.isAxiosError(err)) {
      if (err.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        const serverMsg = typeof err.response.data === 'object' && err.response.data 
          ? JSON.stringify(err.response.data) 
          : err.response.data; // Try to get message from body
        return `服务器错误 (${err.response.status}): ${serverMsg || err.message}`;
      } else if (err.request) {
        // The request was made but no response was received
        return '无法连接到服务器，请检查后端服务是否启动，或 API 路径配置是否正确。';
      } else {
        // Something happened in setting up the request that triggered an Error
        return `请求配置错误: ${err.message}`;
      }
    }
    return defaultMsg;
  };

  // Handlers
  const handleFileSelected = async (selectedFile: File) => {
    setFile(selectedFile);
    setStatus('extracting');
    setErrorMsg('');
    setAudioUrl(''); // Reset previous result

    try {
      const text = await extractTextFromFile(selectedFile);
      setExtractedText(text);
      setStatus('extracted');
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMsg(getErrorMessage(err, '提取文本失败，请检查文件后重试。'));
    }
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setExtractedText(e.target.value);
  };

  const handleGenerateSpeech = async () => {
    if (!extractedText.trim()) return;
    
    setStatus('generating');
    setErrorMsg('');
    
    try {
      const url = await generateSpeech({
        text: extractedText,
        ...ttsParams,
      });
      // The backend returns a relative path like "/files/abc.mp3"
      // Since we are deploying on same domain, we can use it directly
      setAudioUrl(url);
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMsg(getErrorMessage(err, '生成语音失败，请稍后重试。'));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            文档转语音 <span className="text-primary">助手</span>
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            上传文档，编辑文本，一键生成 AI 语音。
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          <div className="p-8">
            
            {/* Step 1: Upload */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-slate-800 mb-3 flex items-center">
                <span className="bg-primary text-white w-6 h-6 rounded-full inline-flex items-center justify-center text-xs mr-2">1</span>
                上传文档
              </h2>
              <FileUpload 
                onFileSelected={handleFileSelected} 
                isLoading={status === 'extracting'} 
              />
              {file && status !== 'extracting' && (
                <div className="mt-2 text-sm text-green-600 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  已选择: {file.name}
                </div>
              )}
            </div>

            {/* Error Display */}
            {status === 'error' && (
              <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700 break-all">{errorMsg}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Edit & Configure (Only visible after extraction) */}
            {(status === 'extracted' || status === 'generating' || status === 'success') && (
              <>
                <div className="mb-8 border-t border-slate-100 pt-8 animate-fade-in">
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="text-lg font-semibold text-slate-800 flex items-center">
                      <span className="bg-primary text-white w-6 h-6 rounded-full inline-flex items-center justify-center text-xs mr-2">2</span>
                      编辑文本 & 配置参数
                    </h2>
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                      {extractedText.length} 字
                    </span>
                  </div>

                  <textarea
                    value={extractedText}
                    onChange={handleTextChange}
                    className="w-full h-48 p-4 mb-6 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-y text-slate-700 leading-relaxed font-mono text-sm shadow-inner"
                    placeholder="提取的文本将显示在这里..."
                  />

                  <Controls 
                    params={ttsParams} 
                    onChange={setTtsParams} 
                    disabled={status === 'generating'} 
                  />

                  <div className="flex justify-end">
                    <button
                      onClick={handleGenerateSpeech}
                      disabled={status === 'generating' || !extractedText.trim()}
                      className={`
                        px-8 py-3 rounded-lg font-semibold text-white shadow-lg transition-all
                        ${status === 'generating' || !extractedText.trim()
                          ? 'bg-slate-400 cursor-not-allowed' 
                          : 'bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 transform hover:-translate-y-0.5'
                        }
                      `}
                    >
                      {status === 'generating' ? (
                        <span className="flex items-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          正在生成语音...
                        </span>
                      ) : (
                        '生成语音'
                      )}
                    </button>
                  </div>
                </div>

                {/* Step 3: Result */}
                {status === 'success' && audioUrl && (
                  <div className="mb-2 border-t border-slate-100 pt-8 animate-fade-in-up">
                    <h2 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                      <span className="bg-green-500 text-white w-6 h-6 rounded-full inline-flex items-center justify-center text-xs mr-2">3</span>
                      生成结果
                    </h2>
                    
                    <div className="bg-slate-50 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-200">
                      <audio controls className="w-full sm:w-2/3" src={audioUrl}>
                        您的浏览器不支持音频播放。
                      </audio>
                      
                      <a 
                        href={audioUrl} 
                        download={`speech-${Date.now()}.mp3`}
                        className="flex items-center justify-center w-full sm:w-auto px-6 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                      >
                        <svg className="w-5 h-5 mr-2 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
                        </svg>
                        下载 MP3
                      </a>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;