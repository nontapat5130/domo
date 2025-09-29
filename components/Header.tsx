import React from 'react';
import { SettingsIcon, MenuIcon, ArrowLeftIcon } from './icons/Icons';

interface HeaderProps {
  novelTitle: string;
  chapterTitle: string;
  onToggleSettings: () => void;
  onToggleChapters: () => void;
  onBack: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  novelTitle,
  chapterTitle,
  onToggleSettings,
  onToggleChapters,
  onBack,
}) => {
  return (
    <header className="flex-shrink-0 bg-gray-950/80 backdrop-blur-sm border-b border-gray-800 p-4 flex items-center justify-between z-20">
      <div className="flex items-center gap-2 md:gap-4 flex-1 min-w-0">
        <button 
          onClick={onBack} 
          className="p-2 rounded-full hover:bg-gray-800 transition-colors text-gray-400 hover:text-white flex-shrink-0"
          aria-label="Back to library"
        >
          <ArrowLeftIcon />
        </button>
        <button onClick={onToggleChapters} className="md:hidden p-2 rounded-full hover:bg-gray-800 transition-colors text-gray-400 hover:text-white flex-shrink-0" aria-label="Toggle chapter list">
          <MenuIcon />
        </button>
        <div className="min-w-0">
          <h1 className="text-lg font-bold text-white truncate" title={novelTitle}>{novelTitle}</h1>
          <p className="text-sm text-gray-400 truncate" title={chapterTitle}>{chapterTitle}</p>
        </div>
      </div>
      <button 
        onClick={onToggleSettings}
        className="p-2 rounded-full hover:bg-gray-800 transition-colors text-gray-400 hover:text-white flex-shrink-0 ml-2"
        aria-label="Open settings"
      >
        <SettingsIcon />
      </button>
    </header>
  );
};
