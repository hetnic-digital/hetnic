'use client'
import { useState, useEffect, useCallback } from 'react'

type Theme = 'light' | 'dark' | 'system'

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(newTheme: Theme) {
  const html = document.documentElement
  const resolved = newTheme === 'system' ? getSystemTheme() : newTheme

  html.classList.toggle('dark', resolved === 'dark')
  html.classList.toggle('light', resolved === 'light')
  localStorage.setItem('theme', newTheme)

  return resolved
}

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>('system')
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('theme') as Theme | null
    const initial = saved || 'system'
    setTheme(initial)
    setResolvedTheme(applyTheme(initial))
  }, [])

  useEffect(() => {
    if (!mounted || theme !== 'system') return

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => setResolvedTheme(applyTheme('system'))
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [theme, mounted])

  const toggleTheme = useCallback(() => {
    const newTheme: Theme =
      theme === 'dark' ? 'light' : theme === 'light' ? 'dark' : 'dark'
    setTheme(newTheme)
    setResolvedTheme(applyTheme(newTheme))
  }, [theme])

  const setSystemTheme = useCallback(() => {
    setTheme('system')
    setResolvedTheme(applyTheme('system'))
  }, [])

  return {
    theme,
    resolvedTheme,
    toggleTheme,
    setSystemTheme,
    mounted,
  }
}
