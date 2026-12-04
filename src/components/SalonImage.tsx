import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SalonImageProps {
  src: string;
  alt: string;
  captionTitle?: string;
  captionSubtitle?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SalonImage({
  src,
  alt,
  captionTitle,
  captionSubtitle,
  className = '',
  loading = 'lazy',
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure
      className={`group relative overflow-hidden rounded-xl border border-[#DFD7CB] bg-[#EDE7DD] shadow-[0_8px_30px_-14px_rgba(36,31,28,0.1)] transition-[border-color,box-shadow] duration-300 hover:border-[#A8834B]/60 hover:shadow-[0_18px_40px_-16px_rgba(36,31,28,0.16)] ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFEBE3] via-[#E8E2D7] to-[#DDD5C8] px-6 py-10 text-center">
          <Sparkles className="mb-3 h-6 w-6 text-[#7E5C2E]" aria-hidden="true" />
          <p className="font-serif text-lg font-semibold text-[#2E2823]">
            {captionTitle ?? alt}
          </p>
        </div>
      )}

      {(captionTitle || captionSubtitle) && !hasError && (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1916]/80 via-[#1E1916]/35 to-transparent px-5 pt-12 pb-4 text-left">
          {captionTitle && (
            <p className="font-serif text-xl font-semibold tracking-tight text-white">
              {captionTitle}
            </p>
          )}
          {captionSubtitle && (
            <p className="mt-0.5 text-xs tracking-wide text-[#EFE8DC]">
              {captionSubtitle}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
