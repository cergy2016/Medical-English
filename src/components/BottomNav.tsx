import React from 'react';
import { Home, BookOpen, Music, BarChart2, Settings } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  hasActivePlayer: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  hasActivePlayer,
}) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'library', label: 'Archive', icon: BookOpen },
    { id: 'soundscapes', label: 'Ambiance', icon: Music },
    { id: 'progress', label: 'Stats', icon: BarChart2 },
    { id: 'settings', label: 'Profile', icon: Settings },
  ];

  return (
    <nav
      className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg z-30 transition-all duration-300 px-3 ${
        hasActivePlayer ? 'pb-2' : 'pb-3'
      }`}
    >
      <div className="backdrop-blur-2xl bg-[#1A1A1A] dark:bg-[#121625] border border-[#C5A059]/40 dark:border-white/15 rounded-2xl flex items-center justify-around py-2 px-1 shadow-2xl">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl active:scale-95 transition-all duration-200 ${
                isActive
                  ? 'text-[#C5A059] dark:text-[#E8C16A] bg-[#C5A059]/20 dark:bg-[#E8C16A]/20 font-bold'
                  : 'text-[#A0A0A0] hover:text-[#F7F5F2]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'scale-110 text-[#C5A059] dark:text-[#E8C16A]' : ''} transition-transform`} />
              <span className="text-[9px] uppercase tracking-widest font-bold">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
