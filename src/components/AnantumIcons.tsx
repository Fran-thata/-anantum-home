import React from 'react';

export function AnantumLogoMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="14.5" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.65" />
      <path
        d="M18 7.5L26.5 25.5H22.2L20.4 21.4H15.6L13.8 25.5H9.5L18 7.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M16.4 18.2H19.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export type LongevityIconType =
  | 'sovereignty'
  | 'custom'
  | 'focus'
  | 'reset'
  | 'serenity'
  | 'shape'
  | 'prevent'
  | 'bioage'
  | 'epigenetic'
  | 'nad'
  | 'hyperbaric';

export function LongevityLineIcon({
  type,
  className = 'w-11 h-11',
}: {
  type: LongevityIconType;
  className?: string;
}) {
  switch (type) {
    case 'sovereignty':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <circle cx="28" cy="28" r="18" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="M19 19C23 23 33 33 37 37M37 19C33 23 23 33 19 37"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="28" cy="28" r="5" fill="#FBF8F3" stroke="currentColor" strokeWidth="1.65" />
          <path d="M28 10V14M28 42V46M10 28H14M42 28H46" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'custom':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <rect x="11" y="11" width="34" height="34" rx="10" stroke="currentColor" strokeWidth="1.65" />
          <path d="M19 22H37M19 28H37M19 34H37" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
          <circle cx="24" cy="22" r="2.6" fill="#FBF8F3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="33" cy="28" r="2.6" fill="#FBF8F3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="26" cy="34" r="2.6" fill="#FBF8F3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'focus':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="1.55" />
          <circle cx="24" cy="24" r="2.2" fill="currentColor" />
          <path d="M24 6V10M24 38V42M6 24H10M38 24H42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'reset':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M36 21C34.5 14.8 29 10.5 22.5 11C15.5 11.6 10.5 17.8 11 24.8C11.5 31.8 17.5 37 24.5 36.8C30 36.6 34.6 33 36.2 28"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <path d="M32 18L36.5 21.5L38.5 16" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'serenity':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M31.5 30.8C25.4 30.8 20.5 25.9 20.5 19.8C20.5 16.5 21.9 13.5 24.2 11.5C17.4 11.9 12 17.5 12 24.4C12 31.5 17.8 37.3 24.9 37.3C30.4 37.3 35.1 33.8 36.9 28.9C35.3 30.1 33.5 30.8 31.5 30.8Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path d="M33 12V16M31 14H35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'shape':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M10 30L18 22L24 27L35 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M29 15H35V21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 36H38" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'prevent':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 8L37 13V23.5C37 31.8 31.4 38.2 24 41C16.6 38.2 11 31.8 11 23.5V13L24 8Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path d="M19 24.5L22.5 28L29.5 20.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'bioage':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <circle cx="28" cy="29" r="16" stroke="currentColor" strokeWidth="1.7" />
          <path d="M28 29L35 22" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M28 19V22M28 36V39M18 29H21M35 29H38" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M23 9H33M28 9V13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'epigenetic':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 10C19 20 37 20 37 28C37 36 19 36 19 46"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M37 10C37 20 19 20 19 28C19 36 37 36 37 46"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M21 15H35M23 21H33M23 35H33M21 41H35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'nad':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <path
            d="M28 10C28 10 16 23.2 16 32.5C16 39.4 21.4 45 28 45C34.6 45 40 39.4 40 32.5C40 23.2 28 10 28 10Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M28 26V36M23 31H33" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'hyperbaric':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="17" width="36" height="22" rx="11" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="22" cy="28" r="5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M31 24H39M31 28H37M31 32H39" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}
