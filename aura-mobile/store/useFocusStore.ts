import { create } from 'zustand';

interface SessionData {
  sessionType: string;
  aiInsight: string;
  color: string;
  x: number;
  y: number;
}

interface FocusState {
  sessionData: SessionData | null;
  setSessionData: (data: SessionData | null) => void;
  clearSession: () => void;
}

export const useFocusStore = create<FocusState>((set) => ({
  sessionData: null,
  setSessionData: (data) => set({ sessionData: data }),
  clearSession: () => set({ sessionData: null }),
}));