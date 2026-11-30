import type { SourceItem } from "../types";

export default function SourceCitation({ sources }: { sources: SourceItem[] }) {
  if (!sources.length) return null;

  return (
    <div className="mt-3 border border-slate-200 bg-slate-50 rounded-sm p-3 space-y-2">
      <div className="flex items-center gap-1">
        <span className="w-1 h-3 bg-indigo-700 rounded-sm" />
        <p className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Sources</p>
      </div>
      {sources.map((s, i) => (
        <div key={i} className="border border-slate-200 bg-white rounded-sm p-2 group hover:border-indigo-300 transition-colors duration-150">
          <div className="flex items-start gap-2 mb-1">
            <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-1.5 py-0.5 rounded-sm">{i + 1}</span>
            <span className="text-[10px] font-medium text-slate-800 truncate" title={s.filename}>{s.filename}</span>
            {s.page_number && (
              <span className="text-[10px] text-slate-500 ml-1">· Page {s.page_number}</span>
            )}
          </div>
          <div className="w-full bg-slate-200 rounded-sm h-1.5 mb-1 overflow-hidden border border-slate-300">
            <div
              className="bg-indigo-700 h-full rounded-sm"
              style={{ width: `${Math.min(Math.max(s.similarity ?? 0, 0), 1) * 100}%` }}
            />
          </div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[9px] text-slate-500">Similarity</span>
            <span className="text-[9px] font-bold text-indigo-700">{((s.similarity ?? 0) * 100).toFixed(0)}% match</span>
          </div>
          <p className="text-[11px] text-slate-700 leading-relaxed line-clamp-2">{s.content}</p>
        </div>
      ))}
    </div>
  );
}