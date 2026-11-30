import ReactMarkdown from "react-markdown";
import type { Message } from "../types";
import SourceCitation from "./SourceCitation";

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  const timestamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] rounded-sm px-4 py-3 ${
        isUser
          ? "bg-indigo-700 text-white border border-indigo-600"
          : "bg-slate-100 text-slate-900 border border-slate-200"
      }`}>
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
            {isUser ? "You" : "Assistant"}
          </span>
        </div>
        <div className="prose prose-sm max-w-none text-leading-relaxed">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>
        <span className={`block mt-2 text-[10px] ${
          isUser ? "text-indigo-200 text-right" : "text-slate-500"
        }`}>{timestamp}</span>
        {message.sources && <SourceCitation sources={message.sources} />}
      </div>
    </div>
  );
}