import React, { useState, useEffect, useCallback } from 'react';
import { ChapterList } from './ChapterList';
import { ReadingPanel } from './ReadingPanel';
import { SettingsMenu } from './SettingsMenu';
import { Header } from './Header';
import { generateChapterContent } from '../services/geminiService';
import type { ReadingSettings, Novel, User, HistoryEntry, Chapter } from '../types';

interface ReaderPageProps {
  novel: Novel;
  onBack: () => void;
  currentUser: User | null;
  initialChapterIndex?: number;
}

export const ReaderPage: React.FC<ReaderPageProps> = ({ novel, onBack, currentUser, initialChapterIndex = 0 }) => {
  const [settings, setSettings] = useState<ReadingSettings>({
    fontSize: 18,
    fontFamily: 'serif',
    lineHeight: 1.8,
  });
  const [currentChapterIndex, setCurrentChapterIndex] = useState(initialChapterIndex);
  const [chapterContent, setChapterContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isChapterListOpen, setIsChapterListOpen] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const cleanupSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const fetchChapter = useCallback(async (chapterIndex: number) => {
    const chapter = novel.chapters[chapterIndex];
    if (!chapter) return;

    cleanupSpeech();
    setIsLoading(true);
    setError(null);
    setChapterContent('');

    const updateHistory = (currentChapter: Chapter) => {
       if (currentUser) {
        const newHistoryEntry: HistoryEntry = {
          novelId: novel.id,
          novelTitle: novel.title,
          novelCoverImage: novel.coverImage,
          lastChapterId: currentChapter.id,
          lastChapterTitle: currentChapter.title,
          readAt: new Date().toISOString(),
        };

        try {
          const historyKey = `reading_history_${currentUser.uid}`;
          const storedHistory = localStorage.getItem(historyKey);
          let history: HistoryEntry[] = storedHistory ? JSON.parse(storedHistory) : [];
          
          history = history.filter(entry => entry.novelId !== novel.id);
          history.unshift(newHistoryEntry);
          
          if (history.length > 50) {
            history = history.slice(0, 50);
          }
          
          localStorage.setItem(historyKey, JSON.stringify(history));
        } catch (e) {
          console.error("Failed to save reading history:", e);
        }
      }
    };


    try {
      // Case 1: Chapter content is already provided (user-uploaded novel)
      if (chapter.content) {
        setChapterContent(chapter.content);
      } else {
        // Case 2: Content needs to be generated (AI novel)
        const cacheKey = `chapter_content_${novel.id}_${chapter.id}`;
        const cachedContent = localStorage.getItem(cacheKey);

        if (cachedContent) {
          // Subcase 2a: Use cached content
          setChapterContent(cachedContent);
        } else {
          // Subcase 2b: Generate content via API
          const generatedContent = await generateChapterContent(chapter.title, novel.synopsis);
          localStorage.setItem(cacheKey, generatedContent); // Save to cache
          setChapterContent(generatedContent);
        }
      }
      
      updateHistory(chapter);

    } catch (err) {
      setError('เกิดข้อผิดพลาดในการสร้างเนื้อหา กรุณาลองใหม่อีกครั้ง');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [novel, currentUser]);


  useEffect(() => {
    setCurrentChapterIndex(initialChapterIndex);
  }, [novel.id, initialChapterIndex]);
  
  useEffect(() => {
      return cleanupSpeech;
  }, []);

  useEffect(() => {
    fetchChapter(currentChapterIndex);
  }, [currentChapterIndex, fetchChapter]);

  const handleChapterSelect = (index: number) => {
    setCurrentChapterIndex(index);
    if(window.innerWidth < 768) {
      setIsChapterListOpen(false);
    }
  };

  const handleToggleSpeech = useCallback(() => {
    if (!window.speechSynthesis || !chapterContent || isLoading) {
      return;
    }

    if (isSpeaking) {
      cleanupSpeech();
    } else {
      const utterance = new SpeechSynthesisUtterance(chapterContent);
      utterance.lang = 'th-TH';
      utterance.rate = 0.95;
      utterance.pitch = 1.1;

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = (e) => {
        console.error('An error occurred during speech synthesis:', e);
        setIsSpeaking(false);
      };
      
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  }, [isSpeaking, chapterContent, isLoading]);

  return (
    <div className="flex h-screen bg-gray-900 text-gray-200 font-sans">
      <ChapterList
        chapters={novel.chapters}
        currentChapterIndex={currentChapterIndex}
        onChapterSelect={handleChapterSelect}
        isOpen={isChapterListOpen}
        onClose={() => setIsChapterListOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          novelTitle={novel.title}
          chapterTitle={novel.chapters[currentChapterIndex]?.title || ''}
          onToggleSettings={() => setIsSettingsOpen(!isSettingsOpen)}
          onToggleChapters={() => setIsChapterListOpen(!isChapterListOpen)}
          onBack={() => {
            cleanupSpeech();
            onBack();
          }}
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <ReadingPanel
            content={chapterContent}
            isLoading={isLoading}
            error={error}
            settings={settings}
          />
        </main>
      </div>
      
      <SettingsMenu
        settings={settings}
        onSettingsChange={setSettings}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        isSpeaking={isSpeaking}
        onToggleSpeech={handleToggleSpeech}
      />
    </div>
  );
};