import { Image } from 'lucide-react';
import { useState } from 'react';

interface ProjectImageProps {
  src?: string;
  alt: string;
  className: string;
  loading?: 'lazy' | 'eager';
}

export function ProjectImage({
  src,
  alt,
  className,
  loading = 'lazy',
}: ProjectImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = !src || failedSrc === src;

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400 ${className}`}
      >
        <Image size={40} aria-hidden="true" />
        <span className="sr-only">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src ?? null)}
      className={className}
    />
  );
}
