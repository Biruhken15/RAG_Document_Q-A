import { useEffect } from "react";
import { useChat } from "./hooks/useChat";
import FileUpload from "./components/FileUpload";
import DocumentList from "./components/DocumentList";
import ChatWindow from "./components/ChatWindow";
import { FileText, Bot, Sparkles } from "lucide-react";

export default function App() {
  const { messages, documents, uploading, loading, upload, removeDoc, send, refreshDocs } = useChat();

  useEffect(() => { refreshDocs(); }, [refreshDocs]);

  return (
    <div className="h-screen flex flex-col bg-slate-100 text-slate-900 border border-slate-200">
      {/* Header */}
      <header className="bg-indigo-700 text-white px-6 py-4 border-b border-indigo-800 shadow-[0_1px_0_0_rgba(0,0,0,0.1)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-500 rounded-md flex items-center justify-center border border-indigo-600">
            <Sparkles size={20} strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">Document Q&A</h1>
            <p className="text-xs text-indigo-200">RAG-powered document assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-indigo-100 bg-indigo-600 px-3 py-1.5 rounded-md border border-indigo-500">
          <Bot size={12} strokeWidth={2} className="mr-1" />
          <span>System Ready</span>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden border-t border-slate-200">
        {/* Sidebar */}
        <aside className="w-80 bg-white border-r border-slate-200 flex flex-col z-10">
          <div className="p-5 border-b border-slate-200 bg-slate-50">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
              <FileText size={14} strokeWidth={2} className="text-indigo-700" />
              Knowledge Base
            </h2>
            <p className="text-xs text-slate-500 mt-1">{documents.length} document{documents.length !== 1 ? "s" : ""}</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <FileUpload onUpload={upload} uploading={uploading} />
            <DocumentList documents={documents} onDelete={removeDoc} />
          </div>
        </aside>

        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col overflow-hidden bg-white border-l border-slate-200 relative">
          <ChatWindow messages={messages} onSend={send} loading={loading} />
        </main>
      </div>
    </div>
  );
}