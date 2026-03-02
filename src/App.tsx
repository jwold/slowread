import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useUIStore } from './store/ui-store';
import { getImportComplete } from './db/operations';
import { useSwipeNavigation } from './hooks/use-swipe-navigation';
import { Header } from './components/layout/Header';
import { PageIndicator } from './components/layout/PageIndicator';
import { PageShell } from './components/layout/PageShell';
import { HomePage } from './components/pages/HomePage';
import { CategoryPage } from './components/pages/CategoryPage';
import { ArticleReader } from './components/reader/ArticleReader';
import { ImportWizard } from './components/import/ImportWizard';

function App() {
  const [ready, setReady] = useState(false);
  const showImportWizard = useUIStore((s) => s.showImportWizard);
  const setShowImportWizard = useUIStore((s) => s.setShowImportWizard);
  const readerArticleId = useUIStore((s) => s.readerArticleId);

  useSwipeNavigation();

  useEffect(() => {
    getImportComplete().then((done) => {
      if (!done) setShowImportWizard(true);
      setReady(true);
    });
  }, [setShowImportWizard]);

  if (!ready) return null;

  if (showImportWizard) {
    return <ImportWizard />;
  }

  return (
    <>
      <Header />
      <PageShell>
        <HomePage />
        <CategoryPage category="tech" />
        <CategoryPage category="religion" />
        <CategoryPage category="politics" />
      </PageShell>
      <PageIndicator />

      <AnimatePresence>
        {readerArticleId && <ArticleReader />}
      </AnimatePresence>
    </>
  );
}

export default App;
