import { useFeedRefresh } from '../../hooks/use-feed-refresh';
import { PAGE_NAMES, useUIStore } from '../../store/ui-store';

export function Header() {
  const currentPage = useUIStore((s) => s.currentPage);
  const { refresh, isRefreshing } = useFeedRefresh();

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'var(--spacing-md) var(--spacing-lg)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <h1 style={{ fontSize: '1.125rem' }}>
        {PAGE_NAMES[currentPage]}
      </h1>
      <button
        onClick={refresh}
        disabled={isRefreshing}
        aria-label="Refresh feeds"
        style={{
          padding: 'var(--spacing-xs) var(--spacing-sm)',
          fontSize: '0.8125rem',
          color: 'var(--color-text-secondary)',
          opacity: isRefreshing ? 0.5 : 1,
          transition: 'opacity 0.2s',
        }}
      >
        {isRefreshing ? 'Refreshing...' : 'Refresh'}
      </button>
    </header>
  );
}
