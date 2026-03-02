import { useCategoryArticles } from '../../hooks/use-articles';
import type { Category } from '../../types';
import { ArticleCard } from '../cards/ArticleCard';
import { EmptyState } from '../common/EmptyState';
import { formatDateHeader } from '../../utils/date';

interface CategoryPageProps {
  category: Category;
}

const EMPTY_MESSAGES: Record<Category, { message: string; submessage: string }> = {
  tech: {
    message: 'No tech articles yet',
    submessage: 'Swipe articles from Home to categorize them here.',
  },
  religion: {
    message: 'No religion articles yet',
    submessage: 'Swipe articles from Home to categorize them here.',
  },
  politics: {
    message: 'No politics articles yet',
    submessage: 'Swipe articles from Home to categorize them here.',
  },
};

export function CategoryPage({ category }: CategoryPageProps) {
  const articles = useCategoryArticles(category);

  if (articles === undefined) {
    return <EmptyState message="Loading..." />;
  }

  if (articles.length === 0) {
    const { message, submessage } = EMPTY_MESSAGES[category];
    return <EmptyState message={message} submessage={submessage} />;
  }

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
            <ArticleCard article={article} />
          </div>
        );
      })}
    </div>
  );
}
