import React from 'react';
import { Loader2, AudioLines, Trash2 } from 'lucide-react';

export default function Controls({ onGenerate, onClear, isGenerating, isTextEmpty }) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 justify-between mt-2">
      {/* Help info */}
      <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
        Powered by Microsoft Edge TTS. High-quality neural audio synthesis.
      </span>

      <div className="flex w-full sm:w-auto items-center gap-3">
        {/* Clear Button */}
        <button
          type="button"
          onClick={onClear}
          disabled={isTextEmpty || isGenerating}
          className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-slate-600 dark:text-slate-300 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm border border-slate-200/50 dark:border-slate-700/50"
        >
          <Trash2 className="w-5 h-5" />
          Clear Text
        </button>

        {/* Generate Button */}
        <button
          type="button"
          onClick={onGenerate}
          disabled={isTextEmpty || isGenerating}
          className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-extrabold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Generating speech...</span>
            </>
          ) : (
            <>
              <AudioLines className="w-5 h-5" />
              <span>Generate Speech</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
