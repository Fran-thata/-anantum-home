import React from 'react';
import { LongevityModule, LongevityTreatment } from '../data/clinicData';

export function BrandLogoMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="14.5" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.45" />
      <path
        d="M11.5 25.5L18 9.5L24.5 25.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 20.5H22"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="18" cy="14.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function ModuleLineIcon({
  type,
  className = 'w-10 h-10',
}: {
  type: LongevityModule['iconType'];
  className?: string;
}) {
  switch (type) {
    case 'focus':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="24" cy="24" r="2.5" fill="currentColor" />
          <path d="M24 5V9M24 39V43M5 24H9M39 24H43" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case 'reset':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 17C14 12.5 18 9 24 9C30 9 34 12.5 34 17C34 21 30 23 24 24C18 25 14 27 14 31C14 35.5 18 39 24 39C30 39 34 35.5 34 31"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="24" cy="16.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="24" cy="31.5" r="2.2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'serenity':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M31.5 29.8A13 13 0 0 1 18.2 16.5A13 13 0 1 0 34.8 33.1A12.9 12.9 0 0 1 31.5 29.8Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M31 12V17M28.5 14.5H33.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M37 19V22M35.5 20.5H38.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'shape':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 32L18 23L25 29L39 14"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M31 14H39V22" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 39H39" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.55" />
        </svg>
      );
    case 'prevent':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 9C16 17 32 17 32 24C32 31 16 31 16 39"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M32 9C32 17 16 17 16 24C16 31 32 31 32 39"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path d="M18 14H30M18 34H30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function TreatmentLineIcon({
  type,
  className = 'w-12 h-12',
}: {
  type: LongevityTreatment['iconType'];
  className?: string;
}) {
  switch (type) {
    case 'bioage':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <circle cx="28" cy="29" r="17" stroke="currentColor" strokeWidth="1.75" />
          <path d="M28 19V29L35 33" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23 9H33M28 9V12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M40 15L43 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'epigenetic':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 10C18 19 38 19 38 28C38 37 18 37 18 46"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M38 10C38 19 18 19 18 28C18 37 38 37 38 46"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path d="M20 15H36M22 21H34M22 35H34M20 41H36" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
        </svg>
      );
    case 'nad':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <path
            d="M28 10C28 10 15 24.5 15 34C15 41.2 20.8 47 28 47C35.2 47 41 41.2 41 34C41 24.5 28 10 28 10Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M28 24V38M21 31H35" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'hyperbaric':
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="17" width="40" height="22" rx="11" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="22" cy="28" r="5" stroke="currentColor" strokeWidth="1.65" />
          <path d="M32 25H40M32 31H38" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
          <path d="M18 39V44M38 39V44M14 44H42" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}
