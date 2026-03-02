import { create } from 'zustand';

export type PageIndex = 0 | 1 | 2 | 3;

export const PAGE_NAMES = ['Home', 'Tech', 'Religion', 'Politics'] as const;

interface UIState {
  currentPage: PageIndex;
  setCurrentPage: (page: PageIndex) => void;
  readerArticleId: string | null;
  openReader: (articleId: string) => void;
  closeReader: () => void;
  showImportWizard: boolean;
  setShowImportWizard: (show: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  currentPage: 0,
  setCurrentPage: (page) => set({ currentPage: page }),
  readerArticleId: null,
  openReader: (articleId) => set({ readerArticleId: articleId }),
  closeReader: () => set({ readerArticleId: null }),
  showImportWizard: false,
  setShowImportWizard: (show) => set({ showImportWizard: show }),
}));
