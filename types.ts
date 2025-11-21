
export enum ResultType {
  SUCCESS = 1,
  FAILURE = -1,
  PENDING = 0
}

export interface Habit {
  id: string;
  name: string;
  description?: string;
  isNegativeHabit?: boolean; // e.g. "Don't do Trading". If true, doing it is -1.
}

export interface DailyBriefing {
  priorities: string[]; // Should be length 3
  notes: string;
}

export interface DailyLog {
  date: string; // ISO string YYYY-MM-DD
  results: Record<string, ResultType>; // Map habit ID to result
  briefing?: DailyBriefing; // New field for productivity tracking
  note?: string; // Legacy field, keeping for compatibility or extra notes
}

export interface StudyModule {
  id: string;
  code: string;
  title: string;
  timeEstimateMinutes: number;
  dueDate: string;
  completed: boolean;
}

export interface StudyWeek {
  id: string;
  weekLabel: string;
  dateRange: string;
  isUnavailable?: boolean;
  modules: StudyModule[];
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string; // e.g., "Business Standard"
  author?: string;
  publishedAt: string;
  category: 'Markets' | 'Economy' | 'Opinion' | 'Tech' | 'Global';
  imageUrl?: string;
  url?: string; // Link to full article
  isPremium?: boolean;
}

export interface PressReaderConfig {
  apiKey: string;
  apiSecret?: string;
  endpointUrl: string; // Allows overriding if using a specific proxy or region
  autoRefresh: boolean;
}

export interface AppState {
  logs: DailyLog[];
  studyPlan: StudyWeek[];
}
