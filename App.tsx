import React, { useState, useEffect } from 'react';
import { HomePage } from './components/HomePage';
import { ReaderPage } from './components/ReaderPage';
import { UploadPage } from './components/UploadPage';
import { LoginPage } from './components/LoginPage';
import { SignUpPage } from './components/SignUpPage';
import { HistoryPage } from './components/HistoryPage';
import type { Novel, Chapter, User } from './types';
import { generateInitialNovels } from './services/geminiService';
import { COVER_IMAGES } from './constants';
import { auth, onAuthStateChanged, signOut as firebaseSignOut, type FirebaseUser } from './services/firebaseService';
import { INITIAL_USER_NOVELS } from './initialData';

const App: React.FC = () => {
  const [aiNovels, setAiNovels] = useState<Novel[]>([]);
  const [userNovels, setUserNovels] = useState<Novel[]>([]);
  const [isGeneratingNovels, setIsGeneratingNovels] = useState(false);
  const [view, setView] = useState<{ page: 'home-ai' | 'home-user' | 'reader' | 'upload' | 'login' | 'signup' | 'history'; novelId?: string; chapterId?: number }>({ page: 'home-user' });
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      console.warn("Firebase not initialized. Auth functionality is disabled.");
      setIsAuthLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user: FirebaseUser | null) => {
      if (user) {
        setCurrentUser({ uid: user.uid, email: user.email });
      } else {
        setCurrentUser(null);
      }
      setIsAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load or initialize user novels
        const storedUserNovels = localStorage.getItem('user_novels');
        if (storedUserNovels) {
          setUserNovels(JSON.parse(storedUserNovels));
        } else {
          // First time user, or localStorage cleared. Seed with initial user novels.
          setUserNovels(INITIAL_USER_NOVELS);
          localStorage.setItem('user_novels', JSON.stringify(INITIAL_USER_NOVELS));
        }

        const storedAiNovels = localStorage.getItem('ai_novels');
        if (storedAiNovels) {
          setAiNovels(JSON.parse(storedAiNovels));
        } else {
          setIsGeneratingNovels(true);
          const generatedData = await generateInitialNovels();

          const newAiNovels: Novel[] = generatedData.map((novelData, novelIndex) => ({
            title: novelData.title,
            synopsis: novelData.synopsis,
            category: novelData.category,
            id: `ai-novel-${Date.now()}-${novelIndex}`,
            coverImage: COVER_IMAGES[novelIndex % COVER_IMAGES.length],
            chapters: novelData.chapters.map((chap, chapIndex) => ({
              ...chap,
              id: chapIndex + 1,
            })),
            source: 'ai',
          }));

          setAiNovels(newAiNovels);
          localStorage.setItem('ai_novels', JSON.stringify(newAiNovels));
        }
      } catch (error) {
        console.error("Failed to load or generate novels", error);
      } finally {
        setIsGeneratingNovels(false);
      }
    };

    loadData();
  }, []);


  const handleGoHome = () => {
    window.scrollTo(0, 0);
    setView({ page: 'home-user' });
  };
  
  const handleGoToHistory = () => {
     if (!currentUser) {
      alert("กรุณาเข้าสู่ระบบเพื่อดูประวัติการอ่าน");
      setView({ page: 'login' });
    } else {
      setView({ page: 'history' });
    }
  };

  const handleGoToUpload = () => {
    if (!currentUser) {
      alert("กรุณาเข้าสู่ระบบก่อนอัปโหลดนิยาย");
      setView({ page: 'login' });
    } else {
      setView({ page: 'upload' });
    }
  };

  const handleGoToLogin = () => setView({ page: 'login' });
  const handleGoToSignUp = () => setView({ page: 'signup' });
  const handleGoToHomeAI = () => setView({ page: 'home-ai' });
  const handleGoToHomeUser = () => setView({ page: 'home-user' });
  
  const handleSelectNovel = (novelId: string, chapterId?: number) => {
    window.scrollTo(0, 0);
    setView({ page: 'reader', novelId, chapterId });
  };

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await firebaseSignOut(auth);
      handleGoHome();
    } catch (error) {
      console.error("Logout error:", error);
      alert("เกิดข้อผิดพลาดในการออกจากระบบ");
    }
  };

  const handleAuthSuccess = () => {
    handleGoHome();
  };
  
  const handleAddNovel = (newNovelData: Omit<Novel, 'id' | 'chapters' | 'source'> & { chapters: Omit<Chapter, 'id'>[] }) => {
    const novelWithIds: Novel = {
      ...newNovelData,
      id: `user-novel-${Date.now()}`,
      chapters: newNovelData.chapters.map((chap, index) => ({ ...chap, id: index + 1 })),
      source: 'user',
    };
    
    const updatedUserNovels = [...userNovels, novelWithIds];
    setUserNovels(updatedUserNovels);
    localStorage.setItem('user_novels', JSON.stringify(updatedUserNovels));
    setView({ page: 'home-user' });
  };

  const allNovels = [...aiNovels, ...userNovels];
  const selectedNovel = view.page === 'reader' && view.novelId
    ? allNovels.find(n => n.id === view.novelId)
    : null;

  useEffect(() => {
    if (view.page === 'reader' && view.novelId && !selectedNovel && allNovels.length > 0) {
      handleGoHome();
    }
  }, [view, selectedNovel, allNovels]);

  if (isAuthLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-gray-500"></div>
      </div>
    );
  }

  const renderPage = () => {
    switch (view.page) {
      case 'reader': {
        if (!selectedNovel) return null; 
        let initialChapterIndex = 0;
        if (view.chapterId) {
          const foundIndex = selectedNovel.chapters.findIndex(c => c.id === view.chapterId);
          if (foundIndex !== -1) {
            initialChapterIndex = foundIndex;
          }
        }
        return <ReaderPage 
          novel={selectedNovel} 
          onBack={handleGoHome} 
          currentUser={currentUser}
          initialChapterIndex={initialChapterIndex}
        />;
      }
      case 'history':
        return <HistoryPage 
          currentUser={currentUser}
          onSelectNovel={handleSelectNovel}
          onBack={handleGoHome}
        />;
      case 'upload':
        return <UploadPage onSave={handleAddNovel} onBack={handleGoHome} />;
      case 'login':
        return <LoginPage onSuccess={handleAuthSuccess} onBack={handleGoHome} onGoToSignUp={handleGoToSignUp} />;
      case 'signup':
        return <SignUpPage onSuccess={handleAuthSuccess} onBack={handleGoHome} onGoToLogin={handleGoToLogin} />;
      case 'home-ai':
      case 'home-user':
      default:
        const isAiPage = view.page === 'home-ai';
        const novelsToShow = isAiPage ? aiNovels : userNovels;
        return <HomePage 
          novels={novelsToShow}
          isGeneratingNovels={isAiPage && isGeneratingNovels}
          onSelectNovel={handleSelectNovel} 
          onGoToUpload={handleGoToUpload} 
          onGoToLogin={handleGoToLogin} 
          onGoToSignUp={handleGoToSignUp} 
          onLogout={handleLogout} 
          currentUser={currentUser} 
          onGoToHistory={handleGoToHistory}
          onGoToHomeAI={handleGoToHomeAI}
          onGoToHomeUser={handleGoToHomeUser}
          pageType={isAiPage ? 'home-ai' : 'home-user'}
        />;
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 font-sans">
      {renderPage()}
    </div>
  );
};

export default App;