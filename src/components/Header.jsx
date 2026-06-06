import React from 'react';
import { Volume2, Sun, Moon } from 'lucide-react';

export default function Header({ darkMode, toggleDarkMode }) {
  return (
    <header className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-2xl shadow-lg shadow-indigo-500/30 text-white animate-pulse">
          <Volume2 className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-pink-400">
            Free Text To Speech
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Convert text into realistic AI speech
          </p>
        </div>
      </div>
      
      <button
        onClick={toggleDarkMode}
        aria-label="Toggle Theme"
        className="flex items-center justify-center p-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-all duration-200 border border-slate-200/50 dark:border-slate-700/50 shadow-sm"
      >
        {darkMode ? <Sun className="w-5 h-5 text-amber-400 animate-spin-slow" /> : <Moon className="w-5 h-5 text-indigo-500" />}
      </button>
    </header>
  );
}
