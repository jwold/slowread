import { useEffect } from 'react';
import { useUIStore, type PageIndex } from '../store/ui-store';

export function useSwipeNavigation() {
  const { currentPage, setCurrentPage } = useUIStore();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Don't intercept if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === 'ArrowLeft' && currentPage > 0) {
        setCurrentPage((currentPage - 1) as PageIndex);
      } else if (e.key === 'ArrowRight' && currentPage < 3) {
        setCurrentPage((currentPage + 1) as PageIndex);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, setCurrentPage]);

  const goToPage = (page: PageIndex) => setCurrentPage(page);

  return { currentPage, goToPage };
}
