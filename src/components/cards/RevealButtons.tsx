import type { Category } from '../../types';

interface RevealButtonsProps {
  onCategorize: (category: Category) => void;
}

const BUTTONS: { category: Category; label: string; color: string }[] = [
  { category: 'tech', label: 'Tech', color: 'var(--color-tech)' },
  { category: 'religion', label: 'Rel.', color: 'var(--color-religion)' },
  { category: 'politics', label: 'Pol.', color: 'var(--color-politics)' },
];

export function RevealButtons({ onCategorize }: RevealButtonsProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'stretch',
      }}
    >
      {BUTTONS.map(({ category, label, color }) => (
        <button
          key={category}
          onClick={(e) => {
            e.stopPropagation();
            onCategorize(category);
          }}
          style={{
            width: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: color,
            color: '#fff',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.02em',
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
