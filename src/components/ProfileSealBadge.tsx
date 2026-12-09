import {
  BookOpen,
  Compass,
  Feather,
  Microscope,
  Palette,
  Rocket,
  Terminal,
} from 'lucide-react';
import { getAccentToken, getSealFrameClasses } from '../data/profileTheme';
import { useTheme } from '../hooks/useTheme';
import type { AvatarEmblem, ProfileAccentColor, ProfileFrameStyle } from '../types/gazette';

interface ProfileSealBadgeProps {
  displayName: string;
  avatarIcon?: AvatarEmblem;
  frameStyle?: ProfileFrameStyle;
  accentColor?: ProfileAccentColor;
  size?: 'xs' | 'sm' | 'lg';
}

export function ProfileSealBadge({
  displayName,
  avatarIcon = 'initials',
  frameStyle = 'classic',
  accentColor = 'vermilion',
  size = 'lg',
}: ProfileSealBadgeProps) {
  const { isDark } = useTheme();
  const bgHex = getAccentToken(accentColor, isDark);
  const frameClasses = getSealFrameClasses(frameStyle);

  const initials = (displayName || 'SR')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  const sizeClass =
    size === 'xs'
      ? 'w-5 h-5 text-[10px]'
      : size === 'sm'
        ? 'w-9 h-9 text-xs'
        : 'w-14 h-14 sm:w-20 sm:h-20 text-xl sm:text-3xl';

  const iconClass =
    size === 'xs'
      ? 'w-3 h-3'
      : size === 'sm'
        ? 'w-4 h-4'
        : 'w-6 h-6 sm:w-8 sm:h-8';

  const effectiveFrame = size === 'xs' ? 'border border-[#151412] dark:border-[#DED6C8]' : frameClasses;
  const textContrastClass =
    isDark && accentColor === 'charcoal' ? 'text-[#151412]' : 'text-white';

  const renderInner = () => {
    switch (avatarIcon) {
      case 'compass':
        return <Compass className={iconClass} />;
      case 'quill':
        return <Feather className={iconClass} />;
      case 'code':
        return <Terminal className={iconClass} />;
      case 'microscope':
        return <Microscope className={iconClass} />;
      case 'palette':
        return <Palette className={iconClass} />;
      case 'rocket':
        return <Rocket className={iconClass} />;
      case 'book':
        return <BookOpen className={iconClass} />;
      case 'initials':
      default:
        return <span>{initials || 'CG'}</span>;
    }
  };

  return (
    <div
      className={`${sizeClass} ${effectiveFrame} ${textContrastClass} flex items-center justify-center font-serif font-bold shrink-0 transition-colors`}
      style={{ backgroundColor: bgHex }}
      aria-hidden="true"
    >
      {renderInner()}
    </div>
  );
}
