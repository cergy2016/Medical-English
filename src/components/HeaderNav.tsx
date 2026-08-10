import React, { useState, useEffect } from 'react';
import { UnitId } from '../types';
import { speechEngine } from '../services/speechSynthesis';

interface HeaderNavProps {
  activeUnit: UnitId;
  overallPercent: number;
  onToggleSidebar: () => void;
  onOpenTutor: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeUnit,
  overallPercent,
  onToggleSidebar,
  onOpenTutor,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const unsubscribe = speechEngine.subscribe((speaking) => {
      setIsSpeaking(speaking);
    });
    return () => unsubscribe();
  }, []);

  const handleStopAudio = () => {
    speechEngine.stop();
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-200 shadow-xs">
      <div className="container mx-auto px-4 md:px-6 py-3 flex justify-between items-center">
        {/* Left branding */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 text-[#264653] hover:bg-gray-100 rounded-lg md:hidden transition"
            aria-label="Toggle Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
          
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 bg-[#264653] rounded-xl flex items-center justify-center text-[#f4f1de] font-extrabold serif text-lg shadow-sm">
              M
            </div>
            <div>
              <h1 className="text-base md:text-lg font-bold text-[#1a1a1a] leading-tight">
                Medical English
              </h1>
              <p className="text-xs text-gray-500 font-medium hidden sm:block">
                Interactive Clinical Guide
              </p>
            </div>
          </div>
        </div>

        {/* Right action controls */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {/* Stop Audio Button (Appears whenever audio is playing) */}
          {isSpeaking && (
            <button
              onClick={handleStopAudio}
              className="flex items-center space-x-1.5 bg-rose-600 text-white hover:bg-rose-700 px-3 py-1.5 rounded-xl font-bold text-xs md:text-sm transition-all shadow-md animate-pulse active:scale-95 cursor-pointer"
              title="Stop playing audio narration or dialogue"
            >
              <span>⏹️</span>
              <span>Stop Audio</span>
            </button>
          )}

          {/* Progress bar */}
          <div className="hidden xs:flex items-center space-x-3 w-28 sm:w-44">
            <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-[#e76f51] h-2.5 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${overallPercent}%` }}
              ></div>
            </div>
            <span className="text-xs font-bold text-[#264653] w-10 text-right">
              {Math.round(overallPercent)}%
            </span>
          </div>

          {/* AI Tutor Button */}
          <button
            onClick={onOpenTutor}
            className="flex items-center space-x-1.5 bg-[#264653] text-[#f4f1de] hover:bg-[#1b323c] px-3.5 py-1.5 rounded-xl font-bold text-xs md:text-sm transition-all shadow-sm transform hover:-translate-y-0.5 active:scale-95"
          >
            <span className="text-sm">✨</span>
            <span className="hidden sm:inline">AI Tutor</span>
          </button>
        </div>
      </div>
    </header>
  );
};
