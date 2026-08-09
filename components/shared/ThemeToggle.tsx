'use client'
import { useTheme } from '@/hooks/useTheme'
import { Sun, Moon } from 'lucide-react'

interface ThemeToggleProps {
  variant?: 'button' | 'icon'
}

export default function ThemeToggle({ variant = 'button' }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme, mounted } = useTheme()

  if (!mounted) {
    return (
      <div
        className={variant === 'icon' ? 'w-9 h-9' : 'w-20 h-8'}
        aria-hidden="true"
      />
    )
  }

  const isDark = resolvedTheme === 'dark'

  if (variant === 'icon') {
    return (
      <button
        onClick={toggleTheme}
        className="p-2 rounded-lg text-text-secondary hover:text-text-primary
          hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-200"
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    )
  }

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-2 px-3 py-1.5 rounded-lg
        bg-black/5 dark:bg-white/5 border border-brand-border
        text-text-secondary hover:text-text-primary
        hover:border-blue-500/30 hover:bg-black/10 dark:hover:bg-white/10
        transition-all duration-200 text-small font-medium"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <>
          <Sun size={16} />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon size={16} />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  )
}
