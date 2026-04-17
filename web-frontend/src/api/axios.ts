/**
 * Axios API client for the Gesture-to-Text backend.
 * Base URL: http://localhost:8000
 */

import axios from 'axios';

export interface PredictionResponse {
  status: 'success' | 'error';
  filename: string;
  prediction: string;
  error_message: string | null;
}

const api = axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 30_000,
});

/**
 * Upload a single image file and get a gesture prediction.
 */
export async function uploadImage(file: File): Promise<PredictionResponse> {
  const form = new FormData();
  form.append('file', file);
  const { data } = await api.post<PredictionResponse>('/api/predict/image', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

/**
 * Upload a video file and get the dominant gesture prediction.
 */
export async function uploadVideo(file: File): Promise<PredictionResponse> {
  const form = new FormData();
  form.append('file', file);
  const { data } = await api.post<PredictionResponse>('/api/predict/video', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export default api;
