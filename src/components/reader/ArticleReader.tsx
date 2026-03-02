import { motion } from 'framer-motion';
import { useArticle } from '../../hooks/use-articles';
import { useUIStore } from '../../store/ui-store';
import { markArticleRead } from '../../db/operations';
import { useEffect } from 'react';

export function ArticleReader() {
  const articleId = useUIStore((s) => s.readerArticleId);
  const closeReader = useUIStore((s) => s.closeReader);
  const article = useArticle(articleId);

  // Mark as read when opened
  useEffect(() => {
    if (articleId) {
      markArticleRead(articleId);
    }
  }, [articleId]);

  if (!articleId || !article) return null;

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.2}
      onDragEnd={(_, info) => {
        if (info.offset.y > 100 || info.velocity.y > 300) {
          closeReader();
        }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--color-bg)',
        zIndex: 50,
        overflowY: 'auto',
        touchAction: 'pan-y',
      }}
    >
      {/* Drag indicator */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          padding: 'var(--spacing-sm)',
          position: 'sticky',
          top: 0,
          background: 'var(--color-bg)',
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: '40px',
            height: '4px',
            borderRadius: '2px',
            background: 'var(--color-border)',
          }}
        />
      </div>

      <div
        style={{
          maxWidth: 'var(--max-width)',
          margin: '0 auto',
          padding: 'var(--spacing-md) var(--spacing-lg)',
          paddingBottom: 'var(--spacing-2xl)',
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <button
            onClick={closeReader}
            style={{
              fontSize: '0.8125rem',
              color: 'var(--color-text-secondary)',
              marginBottom: 'var(--spacing-md)',
              padding: 'var(--spacing-xs) 0',
            }}
          >
            &larr; Back
          </button>

          <p
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-text-secondary)',
              marginBottom: 'var(--spacing-xs)',
            }}
          >
            {article.feedTitle}
          </p>

          <h1
            style={{
              fontSize: '1.5rem',
              lineHeight: 1.3,
              marginBottom: 'var(--spacing-sm)',
            }}
          >
            {article.title}
          </h1>

          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '0.8125rem',
              color: 'var(--color-tech)',
              display: 'inline-block',
            }}
          >
            Open original &rarr;
          </a>
        </div>

        {/* Content */}
        {article.content ? (
          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: article.content }}
            style={{
              fontSize: '1rem',
              lineHeight: 1.8,
            }}
          />
        ) : article.excerpt ? (
          <p style={{ fontSize: '1rem', lineHeight: 1.8 }}>
            {article.excerpt}
          </p>
        ) : (
          <p
            style={{
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
              padding: 'var(--spacing-xl)',
            }}
          >
            No content available. Open the original article to read.
          </p>
        )}
      </div>
    </motion.div>
  );
}
