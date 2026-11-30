import axios from "axios";
import type { DocumentItem, ChatResponse } from "../types";

const API = axios.create({ baseURL: "http://localhost:8000/api/v1" });

export const uploadDocument = async (file: File): Promise<DocumentItem> => {
  const form = new FormData();
  form.append("file", file);
  const { data } = await API.post("/documents/upload", form);
  return data;
};

export const listDocuments = async (): Promise<DocumentItem[]> => {
  const { data } = await API.get("/documents/");
  return data;
};

export const deleteDocument = async (id: string) => {
  await API.delete(`/documents/${id}`);
};

export const askQuestion = async (sessionId: string, question: string): Promise<ChatResponse> => {
  const { data } = await API.post("/chat/", { session_id: sessionId, question });
  return data;
};