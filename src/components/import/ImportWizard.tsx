import { useState } from 'react';
import { FileDropZone } from './FileDropZone';
import { parseOPML } from '../../services/opml-parser';
import { parseImportFile } from '../../services/import-files';
import { upsertFeeds, upsertArticles, setImportComplete } from '../../db/operations';
import { useUIStore } from '../../store/ui-store';
import type { Feed, Article } from '../../types';

type Step = 'opml' | 'bookmarks' | 'favorites' | 'later' | 'done';

const STEPS: Step[] = ['opml', 'bookmarks', 'favorites', 'later'];

const STEP_CONFIG: Record<
  string,
  { title: string; description: string; accept: string }
> = {
  opml: {
    title: 'RSS Feeds',
    description:
      'Drop your OPML file to import RSS subscriptions. Export this from your current reader.',
    accept: '.opml,.xml',
  },
  bookmarks: {
    title: 'Bookmarks &rarr; Tech',
    description:
      'Drop a JSON file of bookmarks. These will be categorized as Tech.',
    accept: '.json',
  },
  favorites: {
    title: 'Favorites &rarr; Religion',
    description:
      'Drop a JSON file of favorites. These will be categorized as Religion.',
    accept: '.json',
  },
  later: {
    title: 'Read Later &rarr; Politics',
    description:
      'Drop a JSON file of saved articles. These will be categorized as Politics.',
    accept: '.json',
  },
};

export function ImportWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [filesLoaded, setFilesLoaded] = useState<Set<Step>>(new Set());
  const [isImporting, setIsImporting] = useState(false);
  const setShowImportWizard = useUIStore((s) => s.setShowImportWizard);

  const step = STEPS[currentStep];
  const config = STEP_CONFIG[step];

  function handleFile(content: string) {
    if (step === 'opml') {
      const parsed = parseOPML(content);
      setFeeds(parsed);
    } else {
      const source = step as 'bookmarks' | 'favorites' | 'later';
      try {
        const parsed = parseImportFile(content, source);
        setArticles((prev) => [
          ...prev.filter((a) => a.importedFrom !== source),
          ...parsed,
        ]);
      } catch {
        // Invalid JSON - silently ignore
        return;
      }
    }
    setFilesLoaded((prev) => new Set([...prev, step]));
  }

  async function handleFinish() {
    setIsImporting(true);
    try {
      if (feeds.length > 0) await upsertFeeds(feeds);
      if (articles.length > 0) await upsertArticles(articles);
      setImportComplete();
      setShowImportWizard(false);
    } catch {
      // Handle gracefully
    } finally {
      setIsImporting(false);
    }
  }

  function handleNext() {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinish();
    }
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--color-bg)',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-lg)',
      }}
    >
      <div
        style={{
          maxWidth: '480px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--spacing-lg)',
        }}
      >
        <div>
          <h1 style={{ marginBottom: 'var(--spacing-xs)' }}>SlowRead</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
            A calm place for your reading. No counts, no pressure.
          </p>
        </div>

        {/* Step indicator */}
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
          {STEPS.map((s, i) => (
            <div
              key={s}
              style={{
                flex: 1,
                height: '3px',
                borderRadius: '2px',
                background:
                  i <= currentStep
                    ? 'var(--color-text)'
                    : 'var(--color-border)',
                transition: 'background 0.2s',
              }}
            />
          ))}
        </div>

        <div>
          <h2
            style={{ marginBottom: 'var(--spacing-sm)' }}
            dangerouslySetInnerHTML={{ __html: config.title }}
          />
          <FileDropZone
            accept={config.accept}
            label="Drop file here or click to browse"
            description={config.description}
            onFile={handleFile}
            hasFile={filesLoaded.has(step)}
          />
          {step === 'opml' && feeds.length > 0 && (
            <p
              style={{
                marginTop: 'var(--spacing-sm)',
                fontSize: '0.875rem',
                color: 'var(--color-text-secondary)',
              }}
            >
              Found {feeds.length} feed{feeds.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'flex-end' }}>
          {currentStep > 0 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              style={{
                padding: 'var(--spacing-sm) var(--spacing-lg)',
                fontSize: '0.875rem',
                color: 'var(--color-text-secondary)',
              }}
            >
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={isImporting}
            style={{
              padding: 'var(--spacing-sm) var(--spacing-lg)',
              fontSize: '0.875rem',
              fontWeight: 500,
              background: 'var(--color-text)',
              color: 'var(--color-bg)',
              borderRadius: '8px',
              opacity: isImporting ? 0.5 : 1,
            }}
          >
            {isImporting
              ? 'Importing...'
              : currentStep === STEPS.length - 1
                ? 'Finish'
                : filesLoaded.has(step)
                  ? 'Next'
                  : 'Skip'}
          </button>
        </div>

        <button
          onClick={() => {
            setImportComplete();
            setShowImportWizard(false);
          }}
          style={{
            fontSize: '0.8125rem',
            color: 'var(--color-text-secondary)',
            textAlign: 'center',
            padding: 'var(--spacing-sm)',
          }}
        >
          Skip setup entirely
        </button>
      </div>
    </div>
  );
}
