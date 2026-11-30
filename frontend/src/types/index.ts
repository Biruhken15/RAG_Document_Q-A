export interface DocumentItem {
  id: string;
  filename: string;
  status: string;
  created_at: string;
}

export interface SourceItem {
  content: string;
  page_number: number | null;
  filename: string;
  similarity: number;
}

export interface ChatResponse {
  answer: string;
  sources: SourceItem[];
}

export interface Message {
  role: "user" | "assistant";
  content: string;
  sources?: SourceItem[];
}