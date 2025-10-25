import type { HistoryItem } from '../types';

const HISTORY_KEY = 'promptOptimizerHistory';
const SESSION_KEY = 'promptOptimizerSession';
const MAX_HISTORY_ITEMS = 20;

export interface SessionData {
  lastModelId: string;
  lastUserPrompt: string;
}

// --- History Management ---

export const getHistory = (): HistoryItem[] => {
  try {
    const historyJson = localStorage.getItem(HISTORY_KEY);
    return historyJson ? JSON.parse(historyJson) : [];
  } catch (error) {
    console.error("Failed to parse history from localStorage", error);
    return [];
  }
};

const saveHistory = (history: HistoryItem[]): void => {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error("Failed to save history to localStorage", error);
  }
};

export const addToHistory = (item: Omit<HistoryItem, 'id' | 'timestamp'>): HistoryItem[] => {
  const newHistoryItem: HistoryItem = {
    ...item,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  };

  const currentHistory = getHistory();
  const updatedHistory = [newHistoryItem, ...currentHistory].slice(0, MAX_HISTORY_ITEMS);
  saveHistory(updatedHistory);
  return updatedHistory;
};

export const clearHistory = (): HistoryItem[] => {
  saveHistory([]);
  return [];
};


// --- Session Management ---

export const saveLastSession = (sessionData: SessionData): void => {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
  } catch (error) {
    console.error("Failed to save session to localStorage", error);
  }
};

export const getLastSession = (): SessionData | null => {
  try {
    const sessionJson = localStorage.getItem(SESSION_KEY);
    return sessionJson ? JSON.parse(sessionJson) : null;
  } catch (error) {
    console.error("Failed to parse session from localStorage", error);
    return null;
  }
};
