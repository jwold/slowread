import { useUIStore, type PageIndex } from '../../store/ui-store';

const COLORS = [
  'var(--color-text)',
  'var(--color-tech)',
  'var(--color-religion)',
  'var(--color-politics)',
];

export function PageIndicator() {
  const currentPage = useUIStore((s) => s.currentPage);
  const setCurrentPage = useUIStore((s) => s.setCurrentPage);

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 'var(--spacing-sm)',
        padding: 'var(--spacing-md)',
      }}
      aria-label="Page navigation"
    >
      {[0, 1, 2, 3].map((i) => (
        <button
          key={i}
          onClick={() => setCurrentPage(i as PageIndex)}
          aria-label={`Page ${i + 1}`}
          aria-current={currentPage === i ? 'page' : undefined}
          style={{
            width: currentPage === i ? '24px' : '8px',
            height: '8px',
            borderRadius: '4px',
            background:
              currentPage === i
                ? COLORS[i]
                : 'var(--color-border)',
            transition: 'all 0.3s ease',
          }}
        />
      ))}
    </nav>
  );
}
