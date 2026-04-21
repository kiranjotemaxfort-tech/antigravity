"use client";

import { useState, useRef } from "react";
import { UploadCloud, Image as ImageIcon, Loader2 } from "lucide-react";

interface UploadSectionProps {
  onUpload: (file: File) => void;
  analyzing: boolean;
}

export default function UploadSection({ onUpload, analyzing }: UploadSectionProps) {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUpload(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      <div 
        className={`relative group flex flex-col items-center justify-center w-full h-80 rounded-3xl border-2 border-dashed transition-all duration-300 overflow-hidden ${
          dragActive ? "border-primary-500 bg-primary-50/50 dark:bg-primary-900/10" : "border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-800/50"
        } glass-dark`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          ref={inputRef}
          type="file" 
          accept="image/*" 
          onChange={handleChange} 
          className="hidden" 
          disabled={analyzing}
        />
        
        {analyzing ? (
          <div className="flex flex-col items-center justify-center space-y-4 animate-pulse">
            <div className="relative">
              <div className="absolute inset-0 border-4 border-primary-500 rounded-full animate-ping opacity-20"></div>
              <Loader2 className="w-16 h-16 text-primary-500 animate-spin relative z-10" />
            </div>
            <p className="text-lg font-medium text-slate-700 dark:text-slate-300">Our AI is analyzing your item...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-6 p-6 text-center z-10">
            <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <UploadCloud className="w-10 h-10 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-xl font-semibold mb-2">Drag & drop your image here</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Support for JPG, PNG, WEBP up to 10MB
              </p>
            </div>
            <button 
              onClick={() => inputRef.current?.click()}
              className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg shadow-primary-500/30 active:scale-95 flex items-center gap-2"
            >
              <ImageIcon size={18} />
              Browse Files
            </button>
          </div>
        )}

        {/* Decorative background blur */}
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
      </div>
    </div>
  );
}
