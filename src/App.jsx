import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import TextInput from './components/TextInput';
import VoiceSelector from './components/VoiceSelector';
import Controls from './components/Controls';
import AudioPlayer from './components/AudioPlayer';
import { AlertCircle } from 'lucide-react';

const DEFAULT_SAMPLE_TEXT = "Hello, welcome to our free text to speech application. This audio was generated using AI powered voice synthesis.";

export default function App() {
  const [text, setText] = useState(() => {
    return localStorage.getItem('tts_text') || '';
  });
  
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(() => {
    return localStorage.getItem('tts_voice') || '';
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [error, setError] = useState(null);
  
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('tts_theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const utteranceRef = useRef(null);

  // Fetch native browser voices
  useEffect(() => {
    const loadVoices = () => {
      const allVoices = window.speechSynthesis.getVoices();
      setVoices(allVoices);
      
      // Select default voice if none matches
      if (allVoices.length > 0) {
        const savedVoice = localStorage.getItem('tts_voice');
        const voiceExists = allVoices.some(v => v.name === savedVoice);
        if (!voiceExists || !savedVoice) {
          // Fallback order: en-US, en-IN, or first available voice
          const defaultVoice = 
            allVoices.find(v => v.lang.toLowerCase().startsWith('en-us')) ||
            allVoices.find(v => v.lang.toLowerCase().startsWith('en-in')) ||
            allVoices[0];
          setSelectedVoice(defaultVoice.name);
        }
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    // Clean up synthesis on unmount
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  // Persist text, voice selection, and theme
  useEffect(() => {
    localStorage.setItem('tts_text', text);
  }, [text]);

  useEffect(() => {
    localStorage.setItem('tts_voice', selectedVoice);
  }, [selectedVoice]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('tts_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('tts_theme', 'light');
    }
  }, [darkMode]);

  const handleInsertSample = () => {
    setText(DEFAULT_SAMPLE_TEXT);
  };

  const handleClear = () => {
    setText('');
    handleStop();
    setError(null);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  };

  const handleGenerate = () => {
    if (!text.trim()) {
      setError("Please enter some text to synthesize.");
      return;
    }

    setError(null);
    window.speechSynthesis.cancel(); // Stop any active synthesis

    const voiceObj = voices.find(v => v.name === selectedVoice);
    if (!voiceObj) {
      setError("Selected voice could not be found on your device.");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voiceObj;

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utterance.onerror = (e) => {
      if (e.error !== 'interrupted') {
        console.error("SpeechSynthesis error:", e);
        setError("An error occurred during local speech synthesis.");
        setIsPlaying(false);
        setIsPaused(false);
      }
    };

    utterance.onpause = () => {
      setIsPaused(true);
    };

    utterance.onresume = () => {
      setIsPaused(false);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handlePlayPause = () => {
    if (!isPlaying) {
      handleGenerate();
    } else if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200/40 dark:bg-indigo-900/10 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-200/40 dark:bg-purple-900/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-[900px] mx-auto flex flex-col gap-8">
        {/* Header Section */}
        <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />

        {/* Main Interface Card */}
        <main className="bg-white dark:bg-slate-900/60 rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200/50 dark:border-slate-800/80 transition-all duration-300">
          <div className="flex flex-col gap-6">
            
            {/* Text Input Component */}
            <TextInput 
              text={text} 
              setText={setText} 
              onInsertSample={handleInsertSample}
              disabled={false} // controls are always responsive in local mode
            />

            {/* Voice Selector Component */}
            <VoiceSelector 
              voices={voices}
              selectedVoice={selectedVoice} 
              setSelectedVoice={setSelectedVoice}
              disabled={isPlaying && !isPaused}
            />

            {/* Controls Component */}
            <Controls 
              onGenerate={handleGenerate}
              onClear={handleClear}
              isGenerating={isPlaying && !isPaused}
              isTextEmpty={!text.trim()}
            />

          </div>

          {/* Error Message Section */}
          {error && (
            <div className="mt-6 flex items-start gap-3 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200/50 dark:border-rose-900/50 text-rose-800 dark:text-rose-400 animate-shake">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div className="text-sm font-semibold">
                {error}
              </div>
            </div>
          )}

          {/* Active Audio/Speech Player Section */}
          {isPlaying && (
            <AudioPlayer 
              isPlaying={isPlaying} 
              isPaused={isPaused} 
              onPlayPause={handlePlayPause}
              onStop={handleStop}
              voiceName={selectedVoice} 
            />
          )}
        </main>
        
        {/* Footer */}
        <footer className="text-center text-xs text-slate-400 dark:text-slate-500 font-medium">
          Free Text To Speech &copy; {new Date().getFullYear()} &middot; Built with React & Web Speech API
        </footer>
      </div>
    </div>
  );
}
