'use client'
import { motion } from 'framer-motion'
import { fadeUpVariant } from '@/lib/utils'

interface SectionHeadingProps {
  badge?: string
  title: string
  highlightedWord?: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  className?: string
}

export default function SectionHeading({
  badge,
  title,
  highlightedWord,
  subtitle,
  align = 'center',
  className = ''
}: SectionHeadingProps) {
  const alignClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end'
  }[align]

  const getTitle = () => {
    if (!highlightedWord) return title
    const parts = title.split(highlightedWord)
    return (
      <>
        {parts[0]}
        <span className="gradient-text">{highlightedWord}</span>
        {parts[1]}
      </>
    )
  }

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={`flex flex-col gap-3 mb-12 ${alignClass} ${className}`}
    >
      {badge && (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold 
          bg-blue-500/10 text-blue-400 border border-blue-500/20 w-fit">
          {badge}
        </span>
      )}
      <h2 className="text-section font-bold text-text-primary leading-tight">
        {getTitle()}
      </h2>
      {subtitle && (
        <p className="text-body-lg text-text-secondary max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
