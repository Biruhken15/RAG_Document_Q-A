import { Trash2, FileText, CheckCircle2, Loader2 } from "lucide-react";
import type { DocumentItem } from "../types";

interface Props {
  documents: DocumentItem[];
  onDelete: (id: string) => void;
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; border: string; icon: React.ReactNode }> = {
  ready: { label: "Ready", color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200", icon: <CheckCircle2 size={10} strokeWidth={2} className="text-emerald-600" /> },
  processing: { label: "Processing", color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200", icon: <Loader2 size={10} strokeWidth={2} className="text-amber-600 animate-spin" /> },
  failed: { label: "Failed", color: "text-rose-700", bg: "bg-rose-50", border: "border-rose-200", icon: <Trash2 size={10} strokeWidth={2} className="text-rose-600" /> },
  uploading: { label: "Uploading", color: "text-indigo-700", bg: "bg-indigo-50", border: "border-indigo-200", icon: <Loader2 size={10} strokeWidth={2} className="text-indigo-600 animate-spin" /> },
};

export default function DocumentList({ documents, onDelete }: Props) {
  if (documents.length === 0) {
    return (
      <section className="border border-slate-200 bg-white rounded-sm p-6">
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <div className="w-8 h-8 rounded-sm bg-slate-200 flex items-center justify-center text-slate-500 mb-3">
            <FileText size={16} strokeWidth={2} />
          </div>
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">No documents</h3>
          <p className="text-[11px] text-slate-500 mt-1">Upload your first document to begin.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-2 border border-slate-200 bg-white rounded-sm p-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">Uploaded Documents</h3>
        <span className="text-[10px] font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-sm">{documents.length}</span>
      </div>
      <ul className="space-y-1">
        {documents.map((doc) => {
          const status = STATUS_CONFIG[doc.status] ?? STATUS_CONFIG.ready;
          return (
            <li key={doc.id} className="flex items-center justify-between bg-white border border-slate-200 rounded-sm p-2 hover:bg-indigo-50 hover:border-indigo-300 transition-colors duration-150 group">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div className="w-6 h-6 rounded-sm bg-slate-100 flex items-center justify-center text-slate-600 shrink-0 border border-slate-200">
                  <FileText size={12} strokeWidth={2} />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-sm font-medium text-slate-900 truncate" title={doc.filename}>{doc.filename}</span>
                  <span className="text-[10px] text-slate-500">{new Date(doc.created_at).toLocaleDateString()}</span>
                </div>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[10px] font-bold ${status.color} ${status.bg} ${status.border}`}>
                  {status.icon} {status.label}
                </span>
              </div>
              <button
                onClick={() => onDelete(doc.id)}
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-sm transition-colors duration-150"
                aria-label={`Delete ${doc.filename}`}
              >
                <Trash2 size={12} strokeWidth={2} />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}