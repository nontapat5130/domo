import React, { useState } from 'react';
import type { Novel, Chapter } from '../types';
import { ArrowLeftIcon, PlusIcon, TrashIcon } from './icons/Icons';
import { NOVEL_CATEGORIES } from '../constants';

type NewNovelData = Omit<Novel, 'id' | 'chapters' | 'source'> & { chapters: Omit<Chapter, 'id'>[] };

interface UploadPageProps {
  onSave: (novelData: NewNovelData) => void;
  onBack: () => void;
}

export const UploadPage: React.FC<UploadPageProps> = ({ onSave, onBack }) => {
  const [title, setTitle] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [category, setCategory] = useState(NOVEL_CATEGORIES[0]);
  const [chapters, setChapters] = useState<(Omit<Chapter, 'id'>)[]>([]);
  const [currentChapterTitle, setCurrentChapterTitle] = useState('');
  const [currentChapterContent, setCurrentChapterContent] = useState('');
  
  const handleAddChapter = () => {
    if (currentChapterTitle.trim() && currentChapterContent.trim()) {
      setChapters([...chapters, { 
        title: currentChapterTitle.trim(), 
        content: currentChapterContent.trim() 
      }]);
      setCurrentChapterTitle('');
      setCurrentChapterContent('');
    } else {
      alert('กรุณากรอกทั้งชื่อบทและเนื้อหาของบท');
    }
  };

  const handleRemoveChapter = (indexToRemove: number) => {
    setChapters(chapters.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && synopsis.trim() && coverImage.trim() && category.trim() && chapters.length > 0) {
      onSave({ title, synopsis, coverImage, category, chapters });
    } else {
      alert('กรุณากรอกข้อมูลให้ครบทุกช่อง และเพิ่มอย่างน้อย 1 บท');
    }
  };

  const inputClass = "w-full bg-gray-800 border border-gray-700 rounded-md py-2 px-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500";
  
  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-800 transition-colors text-gray-400 hover:text-white" aria-label="Back to home">
          <ArrowLeftIcon />
        </button>
        <h1 className="text-3xl font-bold text-white">สร้างนิยายเรื่องใหม่</h1>
      </header>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">ชื่อเรื่อง</label>
          <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} className={inputClass} required />
        </div>
        
        <div>
          <label htmlFor="coverImage" className="block text-sm font-medium text-gray-300 mb-1">URL ภาพปก</label>
          <input type="url" id="coverImage" value={coverImage} onChange={e => setCoverImage(e.target.value)} className={inputClass} placeholder="https://example.com/image.jpg" required />
        </div>

        <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-1">หมวดหมู่</label>
            <select id="category" value={category} onChange={e => setCategory(e.target.value)} className={`${inputClass} appearance-none`}>
                {NOVEL_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>
        </div>

        <div>
          <label htmlFor="synopsis" className="block text-sm font-medium text-gray-300 mb-1">เรื่องย่อ</label>
          <textarea id="synopsis" value={synopsis} onChange={e => setSynopsis(e.target.value)} rows={5} className={inputClass} required></textarea>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-2">รายชื่อบท</h2>
          <div className="space-y-3 max-h-60 overflow-y-auto pr-2 border border-gray-700 rounded-md p-2 mb-4">
            {chapters.map((chapter, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-800 p-3 rounded-md animate-fade-in">
                <span className="text-gray-300 truncate pr-2">บทที่ {index + 1}: {chapter.title}</span>
                <button type="button" onClick={() => handleRemoveChapter(index)} className="text-red-400 hover:text-red-300 flex-shrink-0" aria-label={`Remove ${chapter.title}`}>
                  <TrashIcon />
                </button>
              </div>
            ))}
             {chapters.length === 0 && <p className="text-gray-500 text-center py-4">ยังไม่มีการเพิ่มบท</p>}
          </div>

          <div className="space-y-4 border-t border-gray-700 pt-4">
            <h3 className="text-lg font-semibold text-white">เพิ่มบทใหม่</h3>
            <div>
                <label htmlFor="chapterTitle" className="block text-sm font-medium text-gray-300 mb-1">ชื่อบท</label>
                <input 
                    id="chapterTitle"
                    type="text" 
                    value={currentChapterTitle}
                    onChange={e => setCurrentChapterTitle(e.target.value)}
                    placeholder="เช่น บทที่ 1: การเริ่มต้น"
                    className={inputClass}
                />
            </div>
            <div>
                <label htmlFor="chapterContent" className="block text-sm font-medium text-gray-300 mb-1">เนื้อหา</label>
                <textarea 
                    id="chapterContent"
                    value={currentChapterContent}
                    onChange={e => setCurrentChapterContent(e.target.value)}
                    placeholder="เริ่มต้นเขียนเนื้อหาของบทนี้..."
                    rows={10}
                    className={inputClass}
                ></textarea>
            </div>
            <div className="flex justify-end">
                <button 
                    type="button" 
                    onClick={handleAddChapter} 
                    className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                    aria-label="Add chapter"
                >
                    <PlusIcon />
                    <span>เพิ่มบทนี้</span>
                </button>
            </div>
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed" disabled={!title || !synopsis || !coverImage || !category || chapters.length === 0}>
            บันทึกนิยาย
          </button>
        </div>
      </form>
    </div>
  );
};