import { Coffee } from 'lucide-react';
import { useState } from 'react';

interface ProgressiveImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  eager?: boolean;
  fallbackLabel?: string;
  fallbackTone?: 'dark' | 'cream';
  aspectClassName?: string;
}

export function ProgressiveImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  eager = false,
  fallbackLabel,
  fallbackTone = 'cream',
  aspectClassName,
}: ProgressiveImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex flex-col justify-between p-5 ${aspectClassName ?? 'w-full h-full'} ${
          fallbackTone === 'dark'
            ? 'bg-[#1F1712] text-[#FAF7F1]'
            : 'bg-[#EDE4D6] text-[#1B1410]'
        } ${wrapperClassName}`}
      >
        <Coffee className="w-5 h-5 opacity-65" aria-hidden="true" />
        <p className="font-display text-lg leading-snug">{fallbackLabel ?? alt}</p>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#E7DCCB] ${aspectClassName ?? ''} ${wrapperClassName}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-shimmer bg-gradient-to-r from-[#E7DCCB] via-[#F3ECE1] to-[#E7DCCB] bg-[length:200%_100%]"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        fetchPriority={eager ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
