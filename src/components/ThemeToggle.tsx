import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({ compact = false, className = '' }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Light Paper mode' : 'Switch to Dark Ink mode'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to Light Paper mode' : 'Switch to Dark Ink mode'}
      className={`inline-flex items-center justify-center gap-1.5 border border-[#D6CFC1] dark:border-[#3E3730] bg-[#FFFDF8] dark:bg-[#221E1A] text-[#151412] dark:text-[#F4EFE6] hover:border-[#151412] dark:hover:border-[#DED6C8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C53A13] ${
        compact ? 'min-w-[40px] min-h-[40px] px-2.5' : 'min-h-[40px] px-3 py-1.5 text-xs font-semibold'
      } ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-[#F39C6B]" />
      ) : (
        <Moon className="w-4 h-4 text-[#5C574E]" />
      )}
      {!compact && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </button>
  );
}
