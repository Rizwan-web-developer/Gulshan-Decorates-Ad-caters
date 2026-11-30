import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#541B2B] via-[#3B101C] to-[#252020] p-6 text-center text-[#FFF9F0] ${className}`}
      >
        <Sparkles className="mb-3 h-7 w-7 text-[#C9A45C]" aria-hidden="true" />
        <p className="font-display text-lg font-semibold tracking-wide text-[#FFF9F0]">
          {fallbackTitle || 'Gulshan Decorators & Caterers'}
        </p>
        <p className="mt-1 max-w-xs text-xs text-[#EDE2D2]/80">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
