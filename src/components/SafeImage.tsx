import React, { useState } from 'react';
import { BrandLogoMark } from './DentalIcons';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEE5D7] to-[#D4C4B0] text-[#6B5C4E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandLogoMark className="w-10 h-10 mb-2 text-[#C9AB72]" />
        <span className="text-xs font-medium tracking-wide">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
