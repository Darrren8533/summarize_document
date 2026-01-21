import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface UploadResponse {
  success: boolean;
  id: string;
  fileName: string;
  summary: string;
  documentInfo: {
    wordCount: number;
    charCount: number;
    lineCount: number;
    pages: number;
    preview: string;
  };
  message: string;
}

export interface SummaryResponse {
  success: boolean;
  id: string;
  fileName: string;
  role: string;
  uploadDate: string;
  summary: string;
  documentInfo: any;
  chatHistory: ChatMessage[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatResponse {
  success: boolean;
  question: string;
  answer: string;
  chatHistory: ChatMessage[];
}

export interface HistoryRecord {
  id: string;
  fileName: string;
  fileType: string;
  role: string;
  uploadDate: string;
  wordCount: number;
  pages: number;
}

export interface HistoryResponse {
  success: boolean;
  count: number;
  records: HistoryRecord[];
}

/**
 * Upload a file and generate summary
 */
export async function uploadFile(file: File, role: 'student' | 'instructor'): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('role', role);

  const response = await api.post<UploadResponse>('/api/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
}

/**
 * Get summary by ID
 */
export async function getSummary(id: string): Promise<SummaryResponse> {
  const response = await api.get<SummaryResponse>(`/api/upload/${id}`);
  return response.data;
}

/**
 * Send a chat message
 */
export async function sendChatMessage(id: string, question: string): Promise<ChatResponse> {
  const response = await api.post<ChatResponse>('/api/chat', { id, question });
  return response.data;
}

/**
 * Get chat history
 */
export async function getChatHistory(id: string): Promise<{ success: boolean; id: string; chatHistory: ChatMessage[] }> {
  const response = await api.get(`/api/chat/${id}`);
  return response.data;
}

/**
 * Export summary
 */
export async function exportSummary(id: string, format: 'pdf' | 'docx'): Promise<Blob> {
  const response = await api.get(`/api/export/${id}/${format}`, {
    responseType: 'blob',
  });
  return response.data;
}

/**
 * Get history records
 */
export async function getHistory(query?: string, limit?: number): Promise<HistoryResponse> {
  const params: any = {};
  if (query) params.query = query;
  if (limit) params.limit = limit;

  const response = await api.get<HistoryResponse>('/api/history', { params });
  return response.data;
}

/**
 * Get specific history record
 */
export async function getHistoryRecord(id: string): Promise<any> {
  const response = await api.get(`/api/history/${id}`);
  return response.data;
}

/**
 * Delete a history record
 */
export async function deleteHistoryRecord(id: string): Promise<{ success: boolean; message: string }> {
  const response = await api.delete(`/api/history/${id}`);
  return response.data;
}

export default api;

