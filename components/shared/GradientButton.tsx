'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Spinner from './Spinner'

interface GradientButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'solid' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
}

export default function GradientButton({
  children,
  href,
  onClick,
  variant = 'solid',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  type = 'button',
  icon,
  iconPosition = 'right',
  fullWidth = false
}: GradientButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base'
  }

  const variantClasses = {
    solid: 'gradient-bg text-white hover:opacity-90 shadow-glow hover:shadow-glow-lg',
    outline: `bg-transparent text-text-primary border border-brand-border 
      hover:bg-black/5 dark:hover:bg-white/5 hover:border-blue-500/40`,
    ghost: 'bg-black/5 dark:bg-white/5 text-text-primary border border-brand-border hover:bg-black/10 dark:hover:bg-white/10 hover:border-blue-500/30'
  }

  const baseClasses = `
    inline-flex items-center justify-center gap-2
    font-semibold rounded-xl
    transition-all duration-300
    disabled:opacity-50 disabled:cursor-not-allowed
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `

  const content = (
    <>
      {loading && <Spinner size="sm" />}
      {!loading && icon && iconPosition === 'left' && icon}
      {children}
      {!loading && icon && iconPosition === 'right' && icon}
    </>
  )

  if (href) {
    const isExternal = href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http')

    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className={fullWidth ? 'w-full' : undefined}>
        {isExternal ? (
          <a href={href} onClick={onClick} className={baseClasses}>
            {content}
          </a>
        ) : (
          <Link href={href} onClick={onClick} className={baseClasses}>
            {content}
          </Link>
        )}
      </motion.div>
    )
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={baseClasses}
    >
      {content}
    </motion.button>
  )
}
