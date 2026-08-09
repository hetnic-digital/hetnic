'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { X } from 'lucide-react'
import { NAV_LINKS } from '@/lib/constants'
import { usePathname } from 'next/navigation'
import GradientButton from '@/components/shared/GradientButton'
import Logo from '@/components/shared/Logo'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 z-[120] h-full w-[min(320px,85vw)] 
              bg-brand-card border-l border-brand-border
              flex flex-col lg:hidden overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 
              border-b border-brand-border">
              <Logo size="sm" onClick={onClose} />
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary 
                  hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col p-6 gap-1 flex-1">
              {NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`flex items-center px-4 py-3 rounded-xl font-medium
                      transition-all duration-200 text-body
                      ${pathname === link.href
                        ? 'gradient-bg text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* CTA */}
            <div className="p-6 border-t border-brand-border">
              <GradientButton href="/contact" fullWidth onClick={onClose}>
                Get in Touch
              </GradientButton>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
