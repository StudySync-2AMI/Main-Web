import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function initAtelierTheme(): boolean {
  if (typeof window === 'undefined') return false;
  const saved = localStorage.getItem('studysync_theme');
  const isDark = saved === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  return isDark;
}

export const ThemeToggle: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const [isDark, setIsDark] = useState<boolean>(() => initAtelierTheme());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('studysync_theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() => setIsDark((v) => !v)}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`w-9 h-9 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)] text-[var(--ink-primary)] shadow-[2px_2px_0px_var(--shadow-anchor)] inline-flex items-center justify-center cursor-pointer transition-colors shrink-0 ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-[#E5BE54]" />
      ) : (
        <Moon className="w-4 h-4 text-[#1E3A5F]" />
      )}
    </button>
  );
};

