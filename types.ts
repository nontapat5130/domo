export interface ReadingSettings {
  fontSize: number;
  fontFamily: 'serif' | 'sans';
  lineHeight: number;
}

export interface Chapter {
  id: number;
  title: string;
  content?: string;
}

export interface Novel {
  id: string;
  title: string;
  synopsis: string;
  category: string;
  chapters: Chapter[];
  coverImage: string;
  source: 'ai' | 'user';
}

export interface User {
  uid: string;
  email: string | null;
}

export interface HistoryEntry {
  novelId: string;
  novelTitle: string;
  novelCoverImage: string;
  lastChapterId: number;
  lastChapterTitle: string;
  readAt: string; // ISO 8601 timestamp
}