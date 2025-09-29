import React, { useState } from 'react';
import type { Novel, User } from '../types';
import { UploadIcon, MenuIcon, XIcon, LogoutIcon, HistoryIcon, AiIcon, UsersIcon } from './icons/Icons';

interface HomePageProps {
  novels: Novel[];
  isGeneratingNovels: boolean;
  onSelectNovel: (novelId: string) => void;
  onGoToUpload: () => void;
  onGoToLogin: () => void;
  onGoToSignUp: () => void;
  onLogout: () => void;
  currentUser: User | null;
  onGoToHistory: () => void;
  onGoToHomeAI: () => void;
  onGoToHomeUser: () => void;
  pageType: 'home-ai' | 'home-user';
}

const SideMenu: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void;
  currentUser: User | null;
  onLogout: () => void;
  onGoToLogin: () => void;
  onGoToSignUp: () => void;
  onGoToHistory: () => void;
  onGoToHomeAI: () => void;
  onGoToHomeUser: () => void;
  pageType: 'home-ai' | 'home-user';
}> = ({ isOpen, onClose, currentUser, onLogout, onGoToLogin, onGoToSignUp, onGoToHistory, onGoToHomeAI, onGoToHomeUser, pageType }) => (
  <>
    <div
      className={`fixed inset-0 bg-black bg-opacity-60 z-40 transition-opacity ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      onClick={onClose}
      aria-hidden="true"
    ></div>
    <aside
      className={`fixed top-0 left-0 h-full w-72 bg-gray-950 shadow-2xl p-6 flex flex-col transition-transform duration-300 ease-in-out z-50 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-title"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 id="menu-title" className="text-xl font-bold text-white">
          เมนู
        </h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white" aria-label="Close menu">
          <XIcon />
        </button>
      </div>

      <nav className="flex flex-col space-y-2 mb-4">
        <button 
            onClick={() => { onGoToHomeAI(); onClose(); }}
            className={`w-full flex items-center gap-3 p-3 rounded-md text-lg transition-colors ${pageType === 'home-ai' ? 'bg-gray-800 text-white' : 'text-gray-300 hover:bg-gray-800'}`}
        >
            <AiIcon />
            <span>นิยาย AI</span>
        </button>
        <button 
            onClick={() => { onGoToHomeUser(); onClose(); }}
            className={`w-full flex items-center gap-3 p-3 rounded-md text-lg transition-colors ${pageType === 'home-user' ? 'bg-gray-800 text-white' : 'text-gray-300 hover:bg-gray-800'}`}
        >
            <UsersIcon />
            <span>นิยายจากผู้ใช้</span>
        </button>
      </nav>
      
      <div className="border-t border-gray-700 mt-auto pt-4">
      {currentUser ? (
        <div className="flex flex-col space-y-2">
           <p className="px-3 pb-2 text-sm text-gray-400 truncate" title={currentUser.email ?? ''}>สวัสดี, {currentUser.email}</p>
           <button 
            onClick={() => { onGoToHistory(); onClose(); }}
            className="w-full flex items-center gap-3 p-3 rounded-md text-base text-gray-200 hover:bg-gray-800 transition-colors"
          >
            <HistoryIcon />
            <span>ประวัติการอ่าน</span>
          </button>
          <button 
            onClick={() => { onLogout(); onClose(); }}
            className="w-full flex items-center gap-3 p-3 rounded-md text-base text-red-400 hover:bg-gray-800 transition-colors"
          >
            <LogoutIcon />
            <span>ออกจากระบบ</span>
          </button>
        </div>
      ) : (
        <nav className="flex flex-col space-y-2">
           <button 
            onClick={() => { onGoToHistory(); onClose(); }}
            className="w-full flex items-center gap-3 p-3 rounded-md text-base text-gray-200 hover:bg-gray-800 transition-colors"
          >
            <HistoryIcon />
            <span>ประวัติการอ่าน</span>
          </button>
          <button 
            onClick={() => { onGoToLogin(); onClose(); }}
            className="w-full text-left p-3 rounded-md text-lg text-gray-200 hover:bg-gray-800 transition-colors"
          >
            เข้าสู่ระบบ
          </button>
          <button 
            onClick={() => { onGoToSignUp(); onClose(); }}
            className="w-full text-left p-3 rounded-md text-lg text-gray-200 hover:bg-gray-800 transition-colors"
          >
            สมัครสมาชิก
          </button>
        </nav>
      )}
      </div>
    </aside>
  </>
);

const HomeHeader: React.FC<{ onGoToUpload: () => void; onToggleMenu: () => void }> = ({ onGoToUpload, onToggleMenu }) => (
  <header className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between p-4 md:p-6">
    <button
      onClick={onToggleMenu}
      className="p-2 rounded-full bg-black/20 backdrop-blur-md hover:bg-black/40 text-white transition-colors border border-white/20"
      aria-label="Open menu"
    >
      <MenuIcon />
    </button>
    <button 
      onClick={onGoToUpload} 
      className="flex items-center gap-2 bg-black/20 backdrop-blur-md hover:bg-black/40 text-white font-semibold py-2 px-4 rounded-lg transition-colors border border-white/20"
      aria-label="Upload a new novel"
    >
      <UploadIcon />
      <span className="hidden sm:inline">อัปโหลด</span>
    </button>
  </header>
);

const HeroSection: React.FC<{ novel: Novel; onSelect: (novelId: string) => void }> = ({ novel, onSelect }) => (
  <section className="relative h-[60vh] md:h-[65vh] w-full flex items-end p-4 md:p-8 text-white">
    <div className="absolute inset-0 overflow-hidden">
        <img src={novel.coverImage} alt={`Cover for ${novel.title}`} className="w-full h-full object-cover scale-105 blur-sm" />
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
    
    <div className="relative z-10 flex flex-col md:flex-row items-start gap-6 max-w-7xl mx-auto w-full">
      <img src={novel.coverImage} alt={novel.title} className="hidden md:block w-44 h-auto aspect-[2/3] object-cover rounded-lg shadow-2xl flex-shrink-0" />
      <div className="flex flex-col justify-end md:justify-center h-full">
        <h2 className="text-3xl md:text-5xl font-bold mb-2 line-clamp-2" style={{textShadow: '2px 2px 5px rgba(0,0,0,0.7)'}}>
            {novel.title}
        </h2>
        <p className="text-sm md:text-base text-gray-300 mb-4 line-clamp-3 md:line-clamp-2">
            {novel.synopsis}
        </p>
        <button 
          onClick={() => onSelect(novel.id)}
          className="bg-white text-black font-bold py-2 px-6 rounded-lg self-start hover:bg-gray-200 transition-transform hover:scale-105"
        >
          อ่านเลย
        </button>
      </div>
    </div>
  </section>
);

const NovelCoverCard: React.FC<{ novel: Novel; onSelect: (novelId: string) => void }> = ({ novel, onSelect }) => (
  <button onClick={() => onSelect(novel.id)} className="flex-shrink-0 w-36 md:w-44 space-y-2 group text-left">
    <div className="w-full aspect-[2/3] rounded-md shadow-lg group-hover:scale-105 group-hover:shadow-xl transition-all duration-300 ease-in-out overflow-hidden">
        <img 
          src={novel.coverImage} 
          alt={novel.title}
          className="w-full h-full object-cover" 
        />
    </div>
    <h3 className="text-sm text-gray-200 font-semibold line-clamp-2 pt-1">{novel.title}</h3>
  </button>
);

const NovelShelf: React.FC<{ title: string; novels: Novel[]; onSelectNovel: (novelId: string) => void; }> = ({ title, novels, onSelectNovel }) => (
  <section className="mb-10 md:mb-12">
    <h2 className="text-xl md:text-2xl font-bold text-white mb-4">{title}</h2>
    <div className="flex overflow-x-auto space-x-4 pb-4 -mx-4 px-4 scrollbar-hide">
      {novels.map(novel => (
        <NovelCoverCard key={novel.id} novel={novel} onSelect={onSelectNovel} />
      ))}
    </div>
  </section>
);

export const HomePage: React.FC<HomePageProps> = ({ novels, isGeneratingNovels, onSelectNovel, onGoToUpload, onGoToLogin, onGoToSignUp, onLogout, currentUser, onGoToHistory, onGoToHomeAI, onGoToHomeUser, pageType }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  if (isGeneratingNovels) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
        <div className="relative flex justify-center items-center w-20 h-20">
          <div className="w-full h-full border-4 border-dashed rounded-full animate-spin border-gray-500"></div>
          <p className="absolute text-white font-bold text-lg">AI</p>
        </div>
        <h2 className="text-2xl font-semibold text-white mt-6 mb-2 animate-pulse">กำลังสร้างคลังนิยายของคุณ...</h2>
        <p className="text-gray-400">โปรดรอสักครู่ ระบบกำลังใช้ AI สร้างเรื่องราวกว่า 50 เรื่อง</p>
      </div>
    );
  }

  if (novels.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
         <h2 className="text-2xl font-semibold text-white mb-2">
            {pageType === 'home-user' ? 'ยังไม่มีนิยายที่อัปโหลด' : 'ไม่พบนิยายที่สร้างโดย AI'}
         </h2>
          <p className="text-gray-400 mb-6">
            {pageType === 'home-user' 
              ? 'เริ่มสร้างสรรค์เรื่องราวของคุณโดยการอัปโหลดนิยายเรื่องแรก!'
              : 'กรุณาลองล้างข้อมูลเว็บไซต์เพื่อสร้างใหม่อีกครั้ง'
            }
          </p>
          {pageType === 'home-user' && (
            <button onClick={onGoToUpload} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-lg transition-colors">
              อัปโหลดนิยายเรื่องใหม่
            </button>
          )}
      </div>
    );
  }
  
  const featuredNovel = novels[0];

  const novelsByCategory = novels.slice(1).reduce((acc, novel) => {
    const category = novel.category || 'ไม่มีหมวดหมู่';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(novel);
    return acc;
  }, {} as Record<string, Novel[]>);

  return (
    <div className="w-full">
      <SideMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        currentUser={currentUser}
        onLogout={onLogout}
        onGoToLogin={onGoToLogin}
        onGoToSignUp={onGoToSignUp}
        onGoToHistory={onGoToHistory}
        onGoToHomeAI={onGoToHomeAI}
        onGoToHomeUser={onGoToHomeUser}
        pageType={pageType}
      />
      
      <HomeHeader onGoToUpload={onGoToUpload} onToggleMenu={() => setIsMenuOpen(true)} />
      <HeroSection novel={featuredNovel} onSelect={onSelectNovel} />
      
      <main className="p-4 md:p-6 max-w-7xl mx-auto -mt-16 md:-mt-20">
         {Object.entries(novelsByCategory).map(([category, categoryNovels]) => (
          categoryNovels.length > 0 && (
            <NovelShelf 
              key={category}
              title={category} 
              novels={categoryNovels} 
              onSelectNovel={onSelectNovel} 
            />
          )
        ))}
      </main>
    </div>
  );
};