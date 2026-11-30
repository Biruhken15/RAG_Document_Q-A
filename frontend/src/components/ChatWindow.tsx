import { useState, useRef, useEffect } from "react";
import { Send, RefreshCw } from "lucide-react";
import type { Message } from "../types";
import MessageBubble from "./MessageBubble";

interface Props {
  messages: Message[];
  onSend: (text: string) => Promise<void>;
  loading: boolean;
}

export default function ChatWindow({ messages, onSend, loading }: Props) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "auto" });
    messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const text = input.trim();
    setInput("");
    await onSend(text);
  };

  return (
    <div className="flex flex-col h-full bg-white border-l border-slate-200 relative">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-5">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center pt-20">
            <div className="w-16 h-16 rounded-sm bg-indigo-100 flex items-center justify-center text-indigo-700 mb-6 border border-indigo-200">
              <span className="text-2xl">📄</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2 uppercase tracking-wider">Ask about your documents</h3>
            <p className="text-[12px] text-slate-500 max-w-xs mx-auto mb-6 leading-relaxed">
              Upload a document, then type a question to get AI-powered answers with source citations.
            </p>
          </div>
        )}
        {messages.map((m, i) => (
          <MessageBubble key={i} message={m} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-4 flex gap-2">
        <div className="flex-1 relative">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question about your documents…"
            className="w-full border border-slate-300 rounded-sm px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:border-indigo-700 transition-colors duration-150 disabled:opacity-70 disabled:cursor-not-allowed"
            disabled={loading}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-indigo-700 text-white px-5 py-3 rounded-sm hover:bg-indigo-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 border border-indigo-600 flex items-center justify-center"
        >
          <Send size={16} strokeWidth={2} />
        </button>
      </form>
    </div>
  );
}