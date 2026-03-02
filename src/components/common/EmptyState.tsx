interface EmptyStateProps {
  message: string;
  submessage?: string;
}

export function EmptyState({ message, submessage }: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-2xl)',
        textAlign: 'center',
        minHeight: '200px',
      }}
    >
      <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)' }}>
        {message}
      </p>
      {submessage && (
        <p
          style={{
            fontSize: '0.8125rem',
            color: 'var(--color-text-secondary)',
            marginTop: 'var(--spacing-sm)',
            opacity: 0.7,
          }}
        >
          {submessage}
        </p>
      )}
    </div>
  );
}
