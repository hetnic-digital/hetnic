'use client'
import { motion } from 'framer-motion'

interface StatCardProps {
  value: string
  label: string
  variant?: 'default' | 'hero' | 'large'
  index?: number
}

export default function StatCard({
  value,
  label,
  variant = 'default',
  index = 0,
}: StatCardProps) {
  const variants = {
    default: {
      container: 'p-6 lg:p-8',
      value: 'text-3xl lg:text-4xl xl:text-5xl',
      label: 'text-small lg:text-base',
    },
    hero: {
      container: 'p-3 sm:p-4',
      value: 'text-2xl sm:text-3xl lg:text-4xl',
      label: 'text-[11px] sm:text-xs',
    },
    large: {
      container: 'p-8 lg:p-12',
      value: 'text-4xl lg:text-6xl',
      label: 'text-base lg:text-lg',
    },
  }

  const variantStyles = variants[variant]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      viewport={{ once: true }}
      className="relative z-0 hover:z-30 group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 
        to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 
        transition-all duration-300 pointer-events-none" />

      <div className={`relative ${variantStyles.container} rounded-2xl 
        border border-brand-border bg-gradient-to-br from-brand-card 
        to-brand-dark card-hover flex flex-col gap-3 lg:gap-4 h-full overflow-hidden`}>
        
        <div className="flex items-baseline gap-1">
          <span className={`${variantStyles.value} font-black gradient-text 
            leading-none`}>
            {value}
          </span>
        </div>

        <span className={`${variantStyles.label} text-text-secondary 
          font-medium leading-relaxed flex-1`}>
          {label}
        </span>

        <div className="h-0.5 w-10 gradient-bg rounded-full mt-auto 
          opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </motion.div>
  )
}
