import { useCallback, useEffect, useState } from 'react';

/**
 * Displays a styled NexoR placeholder if the image fails to load
 * or while the src is empty. Real images simply replace the path
 * in content.ts — no redesign needed.
 */
export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  const onError = useCallback(() => setFailed(true), []);

  return (
    <div className={`relative overflow-hidden bg-ink-850 ${className}`}>
      {failed || !src ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-grid">
          <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
            <path
              d="M9 23V9l14 14V9"
              fill="none"
              stroke="#FF6A00"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
            />
          </svg>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/30">
            NexoR — image coming soon
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={onError}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
