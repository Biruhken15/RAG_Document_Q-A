import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, Clock } from "lucide-react";

interface Props {
  onUpload: (file: File) => Promise<void>;
  uploading: boolean;
}

const ACCEPTED_TYPES = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
  "text/plain": [".txt"],
};

export default function FileUpload({ onUpload, uploading }: Props) {
  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) onUpload(accepted[0]);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxFiles: 1,
    disabled: uploading,
  });

  return (
    <section className="space-y-3 border border-slate-200 bg-white rounded-sm p-4">
      <div className="flex items-center gap-2 mb-2">
        <Upload size={14} className="text-indigo-700" />
        <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">Upload Document</span>
      </div>

      <div
        {...getRootProps()}
        className={`border-2 dashed rounded-sm p-6 text-center cursor-pointer transition-colors duration-150 flex flex-col items-center gap-3 ${
          isDragActive
            ? "border-indigo-700 bg-indigo-50"
            : "border-slate-300 hover:border-indigo-600 hover:bg-slate-50"
        } ${uploading ? "opacity-70 pointer-events-none" : ""}`}
      >
        <input {...getInputProps()} />
        <div className={`w-10 h-10 rounded-sm bg-indigo-100 flex items-center justify-center text-indigo-700 border border-indigo-200 transition-all duration-150 transform ${isDragActive ? "scale-105" : ""}`}>
          <Upload size={20} strokeWidth={2} />
        </div>
        <p className="text-sm font-medium text-slate-800">
          {uploading ? "Processing…" : isDragActive ? "Drop to upload" : "Drag & drop file here"}
        </p>
        <p className="text-[10px] text-slate-500">
          PDF • DOCX • TXT
        </p>
      </div>

      {uploading && (
        <div className="flex items-center gap-2 px-3 py-2 bg-amber-100 border border-amber-200 rounded-sm">
          <Clock size={12} className="text-amber-700" />
          <span className="text-xs font-medium text-amber-800">Extracting content from document…</span>
        </div>
      )}
    </section>
  );
}