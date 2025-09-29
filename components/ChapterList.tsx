
import React from 'react';
import type { Chapter } from '../types';
import { XIcon } from './icons/Icons';

interface ChapterListProps {
  chapters: Chapter[];
  currentChapterIndex: number;
  onChapterSelect: (index: number) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const ChapterList: React.FC<ChapterListProps> = ({
  chapters,
  currentChapterIndex,
  onChapterSelect,
  isOpen,
  onClose
}) => {
  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      ></div>
      <aside
        className={`fixed top-0 left-0 h-full bg-gray-950 border-r border-gray-800 w-64 md:w-72 flex-shrink-0 flex flex-col transition-transform duration-300 ease-in-out z-40 md:static md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">สารบัญ</h2>
          <button onClick={onClose} className="md:hidden text-gray-400 hover:text-white">
            <XIcon />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto">
          <ul>
            {chapters.map((chapter, index) => (
              <li key={chapter.id}>
                <button
                  onClick={() => onChapterSelect(index)}
                  className={`w-full text-left p-4 text-sm transition-colors duration-200 ${
                    index === currentChapterIndex
                      ? 'bg-gray-800 text-white font-semibold'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  {chapter.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};
