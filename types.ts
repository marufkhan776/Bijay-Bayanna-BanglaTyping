
export interface KeyMapping {
  char: string;
  shiftChar: string;
  code: string;
  label?: string;
}

export interface KeyMapDictionary {
  [key: string]: KeyMapping;
}

export type LayoutName = 'bijay' | 'probhat' | 'national';

export type PracticeCategory = 'general' | 'daily_conversation' | 'literature' | 'technical' | 'news';

export type PracticeMode = 'standard' | 'news_reporter' | 'lesson' | 'placement';

export interface TypingStats {
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  startTime: number | null;
  totalChars: number;
  longestStreak: number;
}

export interface PracticeContent {
  text: string;
  category: string;
  mode?: PracticeMode;
}

export enum GameState {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  FINISHED = 'FINISHED',
}

// --- NEW TYPES FOR GAMIFICATION ---

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  minWpm: number;
  minAccuracy: number;
}

export interface LessonSection {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface LessonResult {
  stars: number; // 0-5
  wpm: number;
  accuracy: number;
  timestamp: number;
}

export interface GameResult {
  score: number;
  waveReached: number;
  wordsDestroyed: number;
  accuracy: number;
}

export interface UserProgress {
  unlockedLessons: string[]; // List of lesson IDs
  completedLessons: Record<string, LessonResult>;
  earnedBadges: string[];
  totalPlayTime: number; // seconds
  lessonsCompleted: number;
  bestWpm: number;
  currentStreak: number; // days
  lastLoginDate: string;
  // New field for Real World progress storage
  realWorldProgress?: Record<string, { input: string, cursorIndex: number }>;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: any; // Lucide icon component
  color: string;
  condition: (progress: UserProgress) => boolean;
}

export interface NewsArticle {
  id: string | number;
  headline: string;
  dateline: string;
  body: string;
  category: string;
}
