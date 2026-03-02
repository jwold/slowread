import { create } from 'zustand';

interface FeedState {
  isRefreshing: boolean;
  lastRefreshAt: number | null;
  setRefreshing: (v: boolean) => void;
  setLastRefresh: (t: number) => void;
}

export const useFeedStore = create<FeedState>((set) => ({
  isRefreshing: false,
  lastRefreshAt: null,
  setRefreshing: (v) => set({ isRefreshing: v }),
  setLastRefresh: (t) => set({ lastRefreshAt: t }),
}));
