import axios, { AxiosInstance, AxiosError } from 'axios';
import { ExtractResponse, SpeakRequestBody, SpeakResponse } from '../types';

// Create an axios instance with a relative baseURL to support same-domain deployment
// When deployed on Nginx, /api requests will be proxied to the backend
const apiClient: AxiosInstance = axios.create({
  baseURL: '', // Empty string implies relative path to current origin
  timeout: 300000, // 5 minutes timeout for large files
});

export const extractTextFromFile = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await apiClient.post<ExtractResponse>('/api/extract', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.text;
  } catch (error) {
    handleApiError(error);
    throw error;
  }
};

export const generateSpeech = async (payload: SpeakRequestBody): Promise<string> => {
  try {
    const response = await apiClient.post<SpeakResponse>('/api/speak', payload, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data.mp3_url;
  } catch (error) {
    handleApiError(error);
    throw error;
  }
};

const handleApiError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;
    console.error('API Error:', axiosError.response?.data || axiosError.message);
  } else {
    console.error('Unexpected Error:', error);
  }
};
