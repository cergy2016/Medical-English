import React from 'react';
import { UnitId } from '../types';
import { unitsList } from '../data/unitsData';

interface SidebarProps {
  activeUnit: UnitId;
  completedUnits: Record<string, boolean>;
  isOpen: boolean;
  onSelectUnit: (id: UnitId) => void;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeUnit,
  completedUnits,
  isOpen,
  onSelectUnit,
  onClose,
}) => {
  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-screen w-72 bg-[#f4f1de] border-r border-gray-200 z-40 pt-20 pb-8 overflow-y-auto transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="px-4 mb-3">
          <p className="text-xs font-bold uppercase tracking-wider text-gray-400 px-2 mb-1">
            Clinical Units
          </p>
        </div>

        <nav className="space-y-1 px-3">
          {unitsList.map((unit) => {
            const isActive = activeUnit === unit.id;
            const isDone = completedUnits[unit.id];

            return (
              <button
                key={unit.id}
                onClick={() => {
                  onSelectUnit(unit.id);
                  onClose();
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between group ${
                  isActive
                    ? 'bg-[#264653] text-[#f4f1de] font-bold shadow-sm'
                    : 'text-[#264653] hover:bg-black/5 hover:text-[#1a1a1a]'
                }`}
              >
                <div className="truncate pr-2">
                  <span className={`text-xs mr-2 font-bold ${isActive ? 'text-[#e9c46a]' : 'text-[#e76f51]'}`}>
                    U{unit.number}
                  </span>
                  <span className="truncate">{unit.title}</span>
                </div>

                {isDone && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" title="Completed" />
                )}
              </button>
            );
          })}

          <div className="pt-4 mt-4 border-t border-gray-300/60 px-1">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 px-2">
              Reference & Practice
            </p>

            <button
              onClick={() => {
                onSelectUnit('glossary');
                onClose();
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center space-x-2 ${
                activeUnit === 'glossary'
                  ? 'bg-[#264653] text-[#f4f1de] font-bold shadow-sm'
                  : 'text-[#264653] hover:bg-black/5'
              }`}
            >
              <span>📖</span>
              <span>Medical Glossary</span>
            </button>

            <button
              onClick={() => {
                onSelectUnit('tutor');
                onClose();
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center space-x-2 mt-1 ${
                activeUnit === 'tutor'
                  ? 'bg-[#264653] text-[#f4f1de] font-bold shadow-sm'
                  : 'text-[#264653] hover:bg-black/5'
              }`}
            >
              <span>✨</span>
              <span>AI Clinical Tutor</span>
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
};
