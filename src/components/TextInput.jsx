import React, { useState } from 'react';
import { Copy, Trash2, FileText, Check } from 'lucide-react';

export default function TextInput({ text, setText, maxChars = 5000, onInsertSample, disabled }) {
  const [copied, setCopied] = useState(false);

  const handleTextChange = (e) => {
    const value = e.target.value;
    if (value.length <= maxChars) {
      setText(value);
    }
  };

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text:", err);
    }
  };

  const handleClear = () => {
    setText('');
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          Enter Your Text
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onInsertSample}
            disabled={disabled}
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-950/60 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150"
          >
            <FileText className="w-3.5 h-3.5" />
            Sample Text
          </button>
          
          <button
            type="button"
            onClick={handleCopy}
            disabled={!text || disabled}
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 border border-slate-200/40 dark:border-slate-700/40"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-500">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Text
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={!text || disabled}
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-950/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </div>

      <div className="relative">
        <textarea
          value={text}
          onChange={handleTextChange}
          disabled={disabled}
          placeholder="Type or paste your content here... (Supports up to 5,000 characters)"
          className="w-full h-64 p-4 text-base rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-400 transition-all duration-150 resize-none leading-relaxed shadow-inner"
        />
        
        <div className="absolute bottom-4 right-4 text-xs font-medium text-slate-400 dark:text-slate-500 select-none bg-slate-50 dark:bg-slate-900/80 px-2 py-1 rounded-md border border-slate-200/50 dark:border-slate-800/50">
          Characters: {text.length.toLocaleString()} / {maxChars.toLocaleString()}
        </div>
      </div>
    </div>
  );
}
