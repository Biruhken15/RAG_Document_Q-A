import { useState, useCallback } from "react";
import type { Message, DocumentItem } from "../types";
import { askQuestion, uploadDocument, listDocuments, deleteDocument } from "../services/api";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const sessionId = useState(() => crypto.randomUUID())[0];

  const refreshDocs = useCallback(async () => {
    setDocuments(await listDocuments());
  }, []);

  const upload = useCallback(async (file: File) => {
    setUploading(true);
    try {
      await uploadDocument(file);
      await refreshDocs();
    } finally {
      setUploading(false);
    }
  }, [refreshDocs]);

  const removeDoc = useCallback(async (id: string) => {
    await deleteDocument(id);
    await refreshDocs();
  }, [refreshDocs]);

  const send = useCallback(async (text: string) => {
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setLoading(true);
    try {
      const res = await askQuestion(sessionId, text);
      setMessages((prev) => [...prev, { role: "assistant", content: res.answer, sources: res.sources }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Error contacting server." }]);
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  return { messages, documents, uploading, loading, upload, removeDoc, send, refreshDocs };
}