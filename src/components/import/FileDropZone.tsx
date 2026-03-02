import { useCallback, useState, type DragEvent } from 'react';

interface FileDropZoneProps {
  accept: string;
  label: string;
  description: string;
  onFile: (content: string) => void;
  hasFile: boolean;
}

export function FileDropZone({
  accept,
  label,
  description,
  onFile,
  hasFile,
}: FileDropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (text) onFile(text);
      };
      reader.readAsText(file);
    },
    [onFile]
  );

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <label
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--spacing-sm)',
        padding: 'var(--spacing-xl)',
        border: `2px dashed ${isDragging ? 'var(--color-tech)' : hasFile ? 'var(--color-religion)' : 'var(--color-border)'}`,
        borderRadius: 'var(--radius-card)',
        backgroundColor: hasFile
          ? 'var(--color-religion-bg)'
          : isDragging
            ? 'var(--color-tech-bg)'
            : 'transparent',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        textAlign: 'center',
      }}
    >
      <span style={{ fontSize: '1rem', fontWeight: 500 }}>
        {hasFile ? 'File loaded' : label}
      </span>
      <span
        style={{
          fontSize: '0.875rem',
          color: 'var(--color-text-secondary)',
        }}
      >
        {hasFile ? 'Drop another file to replace' : description}
      </span>
      <input
        type="file"
        accept={accept}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
        style={{ display: 'none' }}
      />
    </label>
  );
}
