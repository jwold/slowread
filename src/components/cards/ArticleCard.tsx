import { useState, useCallback } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import type { Article, Category } from '../../types';
import { relativeTime } from '../../utils/date';
import { RevealButtons } from './RevealButtons';
import { categorizeArticle } from '../../db/operations';
import { useUIStore } from '../../store/ui-store';

interface ArticleCardProps {
  article: Article;
  showCategorize?: boolean;
}

export function ArticleCard({ article, showCategorize = false }: ArticleCardProps) {
  const [isSwiped, setIsSwiped] = useState(false);
  const openReader = useUIStore((s) => s.openReader);
  const x = useMotionValue(0);
  const opacity = useTransform(x, [0, 100], [1, 0.9]);

  const handleCategorize = useCallback(
    async (category: Category) => {
      await categorizeArticle(article.id, category);
      setIsSwiped(false);
    },
    [article.id]
  );

  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { x: number } }) => {
      if (info.offset.x > 80) {
        setIsSwiped(true);
      } else {
        setIsSwiped(false);
      }
    },
    []
  );

  const cardContent = (
    <div
      onClick={() => openReader(article.id)}
      style={{
        padding: 'var(--spacing-md)',
        cursor: 'pointer',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-sm)',
          marginBottom: 'var(--spacing-xs)',
          fontSize: '0.75rem',
          color: 'var(--color-text-secondary)',
        }}
      >
        <span>{article.feedTitle}</span>
        <span>&middot;</span>
        <span>{relativeTime(article.publishedAt)}</span>
      </div>
      <h3
        style={{
          marginBottom: article.excerpt ? 'var(--spacing-xs)' : 0,
          lineHeight: 1.4,
        }}
      >
        {article.title}
      </h3>
      {article.excerpt && (
        <p
          style={{
            fontSize: '0.875rem',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {article.excerpt}
        </p>
      )}
    </div>
  );

  if (!showCategorize) {
    return (
      <div
        style={{
          background: 'var(--color-surface)',
          borderRadius: 'var(--radius-card)',
          boxShadow: 'var(--shadow-card)',
          overflow: 'hidden',
        }}
      >
        {cardContent}
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <RevealButtons onCategorize={handleCategorize} />
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 192 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        animate={{ x: isSwiped ? 192 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{
          x,
          opacity,
          background: 'var(--color-surface)',
          position: 'relative',
          zIndex: 1,
          touchAction: 'pan-y',
        }}
      >
        {cardContent}
      </motion.div>
    </div>
  );
}
