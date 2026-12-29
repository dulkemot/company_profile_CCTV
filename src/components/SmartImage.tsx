import {useState} from 'react';
import {Camera} from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B2635] to-[#0D131A] text-[#CBD5E1] px-6 text-center ${containerClassName || 'w-full h-full'}`}
        role="img"
        aria-label={alt}
      >
        <Camera className="w-8 h-8 mb-2 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide opacity-80 max-w-xs">{alt}</span>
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
