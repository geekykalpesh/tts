import React from 'react';
import { Play, Pause, Square, Volume2, Info } from 'lucide-react';

export default function AudioPlayer({ isPlaying, isPaused, onPlayPause, onStop, voiceName }) {
  return (
    <div className="mt-8 p-6 rounded-3xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-purple-950 text-white shadow-xl animate-fade-in border border-indigo-500/20">
      <div className="flex flex-col gap-4">
        
        {/* Title and Active Model */}
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold bg-gradient-to-r from-indigo-200 to-purple-200 bg-clip-text text-transparent flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full bg-indigo-500 ${isPlaying && !isPaused ? 'animate-ping' : ''}`} />
            Local Speech Synthesis
          </h3>
          <span className="text-xs text-indigo-300 font-medium truncate max-w-[200px] sm:max-w-xs">
            Using: {voiceName}
          </span>
        </div>

        {/* Informative Note about download */}
        <div className="flex gap-2 p-3.5 rounded-2xl bg-white/5 border border-white/5 text-xs text-indigo-200/90 leading-relaxed">
          <Info className="w-4 h-4 flex-shrink-0 text-indigo-400 mt-0.5" />
          <p>
            Local browser synthesis runs offline and is 100% free. Generating or downloading MP3 files requires cloud servers, which are disabled in local-only mode.
          </p>
        </div>

        {/* Visual equalizer when speaking */}
        {isPlaying && !isPaused && (
          <div className="flex items-center justify-center gap-1 h-8 my-2 animate-fade-in">
            <span className="w-1 bg-indigo-400 rounded-full h-4 animate-pulse" style={{ animationDelay: '0.1s' }} />
            <span className="w-1 bg-indigo-300 rounded-full h-6 animate-pulse" style={{ animationDelay: '0.2s' }} />
            <span className="w-1 bg-indigo-400 rounded-full h-8 animate-pulse" style={{ animationDelay: '0.3s' }} />
            <span className="w-1 bg-purple-400 rounded-full h-5 animate-pulse" style={{ animationDelay: '0.4s' }} />
            <span className="w-1 bg-purple-300 rounded-full h-7 animate-pulse" style={{ animationDelay: '0.5s' }} />
            <span className="w-1 bg-indigo-400 rounded-full h-4 animate-pulse" style={{ animationDelay: '0.6s' }} />
          </div>
        )}

        {/* Controls Layout */}
        <div className="flex items-center justify-between mt-2 gap-4">
          <div className="flex items-center gap-3">
            {/* Play/Pause/Resume Toggle */}
            <button
              onClick={onPlayPause}
              className="flex items-center justify-center w-14 h-14 rounded-full bg-white hover:bg-slate-100 text-indigo-950 transition-all duration-200 shadow-md hover:scale-105 active:scale-95"
              aria-label={isPlaying && !isPaused ? "Pause" : "Play"}
            >
              {isPlaying && !isPaused ? (
                <Pause className="w-6 h-6 fill-current" />
              ) : (
                <Play className="w-6 h-6 fill-current translate-x-0.5" />
              )}
            </button>

            {/* Stop Button */}
            <button
              onClick={onStop}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200"
              title="Stop Speech"
            >
              <Square className="w-4 h-4 fill-current" />
            </button>
          </div>

          <div className="flex items-center gap-2 text-indigo-200 text-sm font-medium">
            <Volume2 className="w-4 h-4" />
            <span>Speaking...</span>
          </div>
        </div>

      </div>
    </div>
  );
}
