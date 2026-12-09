import { useState } from 'react';
import logoImage from '../assets/images/career_gazette_logo_1796806079183.jpg';

interface GazetteLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<GazetteLogoProps['size']>, string> = {
  sm: 'w-8 h-8 sm:w-9 sm:h-9',
  md: 'w-11 h-11',
  lg: 'w-14 h-14 sm:w-16 sm:h-16',
};

export function GazetteLogo({ size = 'sm', className = '' }: GazetteLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden bg-[#FBF8F1] border border-[#151412]/25 dark:border-[#DED6C8]/60 ${SIZE_CLASSES[size]} ${className}`}
    >
      {!imgFailed ? (
        <img
          src={logoImage}
          alt="The Career Gazette emblem"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover scale-[1.14]"
        />
      ) : (
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full p-1"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14 8H50L56 14V50L50 56H14L8 50V14L14 8Z"
            stroke="#151412"
            strokeWidth="3.5"
          />
          <path
            d="M32 14L38 28L52 32L38 36L32 50L26 36L12 32L26 28L32 14Z"
            fill="#C53A13"
          />
          <path
            d="M32 13L39 27L32 50L25 27L32 13Z"
            fill="#FBF8F1"
            stroke="#151412"
            strokeWidth="2.5"
          />
          <circle cx="32" cy="27" r="2.2" fill="#151412" />
        </svg>
      )}
    </span>
  );
}
