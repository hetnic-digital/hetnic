'use client'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUpVariant } from '@/lib/utils'

interface AnimatedContainerProps {
  children: React.ReactNode
  className?: string
  stagger?: boolean
  delay?: number
  once?: boolean
}

export default function AnimatedContainer({
  children,
  className = '',
  stagger = false,
  delay = 0,
  once = true
}: AnimatedContainerProps) {
  return (
    <motion.div
      variants={stagger ? staggerContainer : fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-50px' }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
