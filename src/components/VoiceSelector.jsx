import React from 'react';
import { Globe, User } from 'lucide-react';

export default function VoiceSelector({ voices, selectedVoice, setSelectedVoice, disabled }) {
  // Group and sort voices by language
  const filteredVoices = voices.filter(voice => {
    const lang = voice.lang.toLowerCase();
    return lang.startsWith('en-us') || lang.startsWith('en-in') || lang.startsWith('hi-in');
  });

  // Fallback to all voices if no matching language voices are found
  const displayVoices = filteredVoices.length > 0 ? filteredVoices : voices;

  const currentVoiceObj = displayVoices.find(v => v.name === selectedVoice) || displayVoices[0] || null;

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
        <User className="w-4 h-4 text-slate-400" />
        Select AI Voice Model (Free Local Synthesis)
      </label>
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Dropdown voice list */}
        <div className="relative md:col-span-2">
          {displayVoices.length === 0 ? (
            <div className="w-full p-4 text-sm text-slate-500 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
              No system voices found. Loading...
            </div>
          ) : (
            <>
              <select
                value={selectedVoice}
                onChange={(e) => setSelectedVoice(e.target.value)}
                disabled={disabled}
                className="w-full p-4.5 pr-10 text-base rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 appearance-none shadow-sm font-medium"
              >
                {displayVoices.map((voice, idx) => (
                  <option key={voice.name + idx} value={voice.name}>
                    {voice.name} ({voice.lang})
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 dark:text-slate-400">
                <Globe className="w-4 h-4" />
              </div>
            </>
          )}
        </div>

        {/* Selected voice card summary */}
        <div className="md:col-span-3 flex items-center p-4 rounded-2xl bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-100/40 dark:border-indigo-950/40 gap-3">
          <div className="flex flex-col gap-1 w-full">
            {currentVoiceObj ? (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300">
                    {currentVoiceObj.lang}
                  </span>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Local Voice Model
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">
                  Name: {currentVoiceObj.name}
                </p>
              </>
            ) : (
              <p className="text-sm text-slate-400">Please wait while system voices load...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
