import { useUncategorizedArticles } from '../../hooks/use-articles';
import { ArticleCard } from '../cards/ArticleCard';
import { EmptyState } from '../common/EmptyState';
import { formatDateHeader } from '../../utils/date';

export function HomePage() {
  const articles = useUncategorizedArticles();

  if (articles === undefined) {
    return (
      <EmptyState message="Loading..." />
    );
  }

  if (articles.length === 0) {
    return (
      <EmptyState
        message="Nothing new to read"
        submessage="Swipe right on articles to categorize them. Add feeds in settings."
      />
    );
  }

  // Group by date
  let lastDateHeader = '';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-sm)',
        padding: 'var(--spacing-md) var(--spacing-lg)',
        paddingBottom: 'var(--spacing-2xl)',
      }}
    >
      {articles.map((article) => {
        const dateHeader = formatDateHeader(article.publishedAt);
        const showHeader = dateHeader !== lastDateHeader;
        lastDateHeader = dateHeader;

        return (
          <div key={article.id}>
            {showHeader && (
              <p
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  color: 'var(--color-text-secondary)',
                  padding: 'var(--spacing-md) 0 var(--spacing-xs)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {dateHeader}
              </p>
            )}
            <ArticleCard article={article} showCategorize />
          </div>
        );
      })}
    </div>
  );
}
