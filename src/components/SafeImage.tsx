import React, { useState } from 'react';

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
        <img src={`${import.meta.env.BASE_URL}brand/isotipo-dorado.png`} alt="" aria-hidden="true" className="w-10 h-10 mb-2 object-contain" />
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
