"use client";

import { useCallback, useRef, useState } from "react";
import type { DragEvent, ChangeEvent } from "react";
import { FileText, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { dictionary } from "@/lib/i18n";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

interface DropzoneProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  onError: (error: string | null) => void;
}

export function Dropzone({ file, onFileChange, onError }: DropzoneProps) {
  const { language, isRtl } = useLanguage();
  const t = dictionary[language].upload;
  const isFa = language === "fa";

  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const validateAndSetFile = useCallback(
    (candidate: File | undefined) => {
      if (!candidate) return;

      if (candidate.type !== "application/pdf") {
        onError(t.errors.fileType);
        return;
      }

      if (candidate.size > MAX_FILE_SIZE) {
        onError(t.errors.fileSize);
        return;
      }

      onError(null);
      onFileChange(candidate);
    },
    [onError, onFileChange, t.errors.fileSize, t.errors.fileType]
  );

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    validateAndSetFile(event.dataTransfer.files?.[0]);
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    validateAndSetFile(event.target.files?.[0]);
  };

  const handleRemove = () => {
    onFileChange(null);
    onError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const formatSize = (bytes: number) => {
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(2)} MB`;
  };

  if (file) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 flex items-center gap-4"
      >
        <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
          <FileText className="w-6 h-6 text-emerald-400" />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-emerald-200 truncate">
            {file.name}
          </p>
          <p dir="ltr" className={cn("font-en mt-1 text-xs text-emerald-300/70", isRtl && "text-right")}>
            {formatSize(file.size)} · {t.fileSelected}
          </p>
        </div>

        <button
          type="button"
          onClick={handleRemove}
          className="w-9 h-9 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center justify-center shrink-0"
          aria-label={t.removeFile}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={cn(
        "cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-200",
        isDragging
          ? "border-blue-400 bg-blue-500/10 scale-[1.01]"
          : "border-slate-700/80 bg-slate-900/40 hover:border-blue-500/60 hover:bg-slate-900/70"
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={handleFileInput}
      />

      <div className="mx-auto w-14 h-14 rounded-2xl bg-blue-500/15 border border-blue-400/20 flex items-center justify-center shadow-lg shadow-blue-500/10">
        <Upload className="w-7 h-7 text-blue-400" />
      </div>

      <p className="mt-4 text-base font-semibold text-white">
        {t.dropzoneTitle}
      </p>

      <p className="mt-1 text-sm text-slate-400">
        {t.dropzoneOr}{" "}
        <span className="text-blue-400 font-medium underline underline-offset-4 hover:text-blue-300">
          {t.dropzoneBrowse}
        </span>
      </p>

      {/* Styled Modern Pill Badge */}
      <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-800 bg-slate-950/80 text-xs font-medium text-slate-300 shadow-inner">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
        {isFa ? (
          <span>
            فقط فایل <span className="latin-word font-en text-blue-300 font-bold">PDF</span> تا حداکثر ۵ مگابایت
          </span>
        ) : (
          <span>
            <span className="font-en text-blue-300 font-bold">PDF</span> format · Max 5MB
          </span>
        )}
      </div>
    </div>
  );
}