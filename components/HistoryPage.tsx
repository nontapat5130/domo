import React, { useState, useEffect } from 'react';
import type { HistoryEntry, User } from '../types';
import { ArrowLeftIcon } from './icons/Icons';

interface HistoryPageProps {
  currentUser: User | null;
  onSelectNovel: (novelId: string, chapterId: number) => void;
  onBack: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ currentUser, onSelectNovel, onBack }) => {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      try {
        const historyKey = `reading_history_${currentUser.uid}`;
        const storedHistory = localStorage.getItem(historyKey);
        if (storedHistory) {
          setHistory(JSON.parse(storedHistory));
        }
      } catch (e) {
        console.error("Failed to load reading history:", e);
      }
    }
    setIsLoading(false);
  }, [currentUser]);

  if (!currentUser) {
    // This case is handled by routing in App.tsx, but serves as a fallback.
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
        <h2 className="text-2xl font-semibold text-white mb-2">กรุณาเข้าสู่ระบบ</h2>
        <p className="text-gray-400">คุณต้องเข้าสู่ระบบเพื่อดูประวัติการอ่านของคุณ</p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-800 transition-colors text-gray-400 hover:text-white" aria-label="Back to home">
          <ArrowLeftIcon />
        </button>
        <h1 className="text-3xl font-bold text-white">ประวัติการอ่าน</h1>
      </header>

      {isLoading && <p className="text-center text-gray-400">กำลังโหลด...</p>}
      
      {!isLoading && history.length === 0 && (
        <div className="text-center py-16">
          <p className="text-lg text-gray-500">คุณยังไม่มีประวัติการอ่าน</p>
          <p className="text-gray-600">เริ่มอ่านนิยายเพื่อสร้างประวัติของคุณ!</p>
        </div>
      )}

      {!isLoading && history.length > 0 && (
        <div className="space-y-4">
          {history.map(entry => (
            <button
              key={entry.novelId}
              onClick={() => onSelectNovel(entry.novelId, entry.lastChapterId)}
              className="w-full flex items-center gap-4 p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors text-left animate-fade-in"
            >
              <img 
                src={entry.novelCoverImage} 
                alt={entry.novelTitle} 
                className="w-16 h-24 object-cover rounded-md flex-shrink-0"
              />
              <div className="flex-grow min-w-0">
                <h3 className="text-lg font-bold text-white truncate">{entry.novelTitle}</h3>
                <p className="text-sm text-gray-400 truncate">
                  อ่านล่าสุด: {entry.lastChapterTitle}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(entry.readAt).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' })}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};