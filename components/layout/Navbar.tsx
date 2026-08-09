'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu } from 'lucide-react'
import { NAV_LINKS } from '@/lib/constants'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import MobileMenu from './MobileMenu'
import Logo from '@/components/shared/Logo'
import GradientButton from '@/components/shared/GradientButton'
import ThemeToggle from '@/components/shared/ThemeToggle'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const { isScrolled } = useScrollPosition()

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-[background-color,box-shadow,border-color] duration-300
          ${isScrolled
            ? 'bg-brand-dark/95 backdrop-blur-xl border-b border-brand-border shadow-card'
            : 'bg-transparent border-b border-transparent'
          }`}
      >
        <div className="container-width">
          <div className="flex items-center justify-between h-16 lg:h-20">

            <Logo size="md" showTagline />

            <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                      ${active
                        ? 'text-text-primary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                  >
                    <span className={active ? 'gradient-text' : undefined}>
                      {link.label}
                    </span>
                    <span
                      className={`pointer-events-none absolute left-4 right-4 bottom-1 h-0.5 rounded-full gradient-bg
                        transition-all duration-300 ease-out origin-center
                        ${active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`}
                      aria-hidden="true"
                    />
                  </Link>
                )
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <ThemeToggle variant="button" />
              <GradientButton href="/contact" size="sm">
                Get in Touch
              </GradientButton>
            </div>

            <div className="lg:hidden flex items-center gap-2">
              <ThemeToggle variant="icon" />
              <button
                onClick={() => setMobileOpen(true)}
                className="p-2 rounded-lg text-text-secondary 
                  hover:text-text-primary hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
