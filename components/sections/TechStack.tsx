'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeading from '@/components/shared/SectionHeading'
import { staggerContainer, scaleInVariant } from '@/lib/utils'
import { techStack, techCategories } from '@/data/techStack'

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string>('All')

  const filtered = activeCategory === 'All'
    ? techStack
    : techStack.filter(t => t.category === activeCategory)

  return (
    <section className="section-padding bg-brand-card relative z-10 overflow-visible">
      <div className="container-width overflow-visible">

        <SectionHeading
          badge="Our Stack"
          title="Technologies We Master"
          highlightedWord="Technologies"
          subtitle="A carefully chosen technology stack — proven, modern, and built for scale."
          align="center"
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {techCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-small font-medium
                transition-all duration-200
                ${activeCategory === category
                  ? 'gradient-bg text-white shadow-glow'
                  : 'bg-brand-dark border border-brand-border text-text-secondary hover:text-text-primary hover:border-blue-500/40'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 
              md:grid-cols-5 lg:grid-cols-7 gap-3 overflow-visible pt-2"
          >
            {filtered.map((tech) => (
              <motion.div
                key={tech.name}
                variants={scaleInVariant}
                whileHover={{ y: -4, scale: 1.05 }}
                className="relative z-0 hover:z-20 flex flex-col items-center gap-2.5 p-4 rounded-2xl
                  bg-brand-dark border border-brand-border
                  hover:border-blue-500/40 hover:shadow-card-hover
                  transition-all duration-300 cursor-default group"
              >
                {/* Color dot as icon indicator */}
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center
                    text-xs font-black"
                  style={{ backgroundColor: tech.color + '20', 
                    border: `1px solid ${tech.color}40` }}
                >
                  <span style={{ color: tech.color }} className="text-[10px] font-bold">
                    {tech.name.slice(0, 2).toUpperCase()}
                  </span>
                </div>

                <span className="text-xs font-medium text-text-secondary 
                  text-center group-hover:text-text-primary transition-colors leading-tight">
                  {tech.name}
                </span>

                {/* Category badge */}
                <span className="text-[10px] text-text-muted">
                  {tech.category}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
