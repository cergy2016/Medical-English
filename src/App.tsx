import React, { useState, useEffect } from 'react';
import { UnitId } from './types';
import { HeaderNav } from './components/HeaderNav';
import { Sidebar } from './components/Sidebar';
import { UnitContent } from './components/UnitContent';
import { GlossarySection } from './components/GlossarySection';
import { AiClinicalTutor } from './components/AiClinicalTutor';
import { speechEngine } from './services/speechSynthesis';

export default function App() {
  const [activeUnit, setActiveUnit] = useState<UnitId>('unit1');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [completedUnits, setCompletedUnits] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('med_english_completed_units');
    return saved ? JSON.parse(saved) : {};
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = speechEngine.subscribe((speaking) => {
      setIsSpeaking(speaking);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    localStorage.setItem('med_english_completed_units', JSON.stringify(completedUnits));
  }, [completedUnits]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleCompleteUnit = (unitId: string) => {
    setCompletedUnits((prev) => ({ ...prev, [unitId]: true }));
    showToast(`🎉 Unit completed! Progress saved.`);
  };

  const completedCount = Object.keys(completedUnits).filter((k) => completedUnits[k]).length;
  const overallPercent = Math.min(100, (completedCount / 15) * 100);

  return (
    <div className="min-h-screen bg-[#f4f1de] text-[#1a1a1a] font-sans antialiased flex flex-col relative selection:bg-[#e76f51]/30">
      {/* Floating Audio Controller Bar */}
      {isSpeaking && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#264653] text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/20 flex items-center space-x-4 animate-slide-up">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e76f51] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#e76f51]"></span>
            </span>
            <span className="text-xs font-bold text-[#f4f1de]">Audio Narration Active</span>
          </div>

          <button
            onClick={() => speechEngine.stop()}
            className="bg-[#e76f51] hover:bg-[#d65a3e] text-white text-xs font-extrabold px-3.5 py-1.5 rounded-xl transition flex items-center space-x-1.5 shadow-sm active:scale-95"
          >
            <span>⏹️</span>
            <span>Stop Audio</span>
          </button>
        </div>
      )}

      {/* Fixed Toast Banner */}
      {toastMessage && !isSpeaking && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#264653] text-[#f4f1de] px-6 py-3 rounded-2xl shadow-2xl z-50 text-xs md:text-sm font-bold border border-white/20 animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Header Bar */}
      <HeaderNav
        activeUnit={activeUnit}
        overallPercent={overallPercent}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        onOpenTutor={() => {
          setActiveUnit('tutor');
          setIsSidebarOpen(false);
        }}
      />

      {/* Sidebar Drawer */}
      <Sidebar
        activeUnit={activeUnit}
        completedUnits={completedUnits}
        isOpen={isSidebarOpen}
        onSelectUnit={(id) => {
          setActiveUnit(id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main View Area */}
      <main className="md:ml-72 pt-20 pb-16 flex-1 px-4">
        {/* Render View based on activeUnit */}
        {activeUnit === 'glossary' ? (
          <GlossarySection />
        ) : activeUnit === 'tutor' ? (
          <AiClinicalTutor />
        ) : (
          <UnitContent
            unitId={activeUnit}
            onCompleteUnit={handleCompleteUnit}
            showToast={showToast}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="md:ml-72 bg-[#1a1a1a] text-[#f4f1de] py-6 px-6 text-center text-xs text-gray-400 border-t border-gray-800">
        <p>Medical English: Interactive Clinical Guide • Designed for Healthcare Professionals & Language Learners</p>
      </footer>
    </div>
  );
}
