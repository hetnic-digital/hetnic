'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import { staggerContainer, fadeUpVariant, scaleInVariant } from '@/lib/utils'
import { portfolioItems } from '@/data/portfolio'

export default function PortfolioShowcase() {
  return (
    <section className="section-padding bg-brand-dark relative z-10 overflow-visible">
      <div className="container-width overflow-visible">

        <SectionHeading
          badge="Recent Work"
          title="Projects We've Built"
          highlightedWord="Built"
          subtitle="A selection of our recent web projects — frontend applications, design systems, and AI-integrated interfaces."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-visible"
        >
          {portfolioItems.slice(0, 3).map((item) => (
            <motion.div
              key={item.id}
              variants={scaleInVariant}
              whileHover={{ y: -6 }}
              className="group relative z-0 hover:z-30 flex flex-col h-full"
            >
              <Link href={`/portfolio/${item.slug}`} className="h-full block">
                <div className="flex flex-col gap-4 p-6 rounded-2xl
                  bg-gradient-to-br from-brand-card to-brand-dark
                  border border-brand-border
                  hover:border-blue-500/40 hover:shadow-card-hover
                  transition-all duration-300 h-full cursor-pointer
                  relative overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}
                    opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                  <div className="relative z-10 flex flex-col gap-4 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center px-2.5 py-1 
                        rounded-full text-xs font-semibold
                        bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        Case Study
                      </span>
                      <span className="text-xs text-text-muted font-medium text-right">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="text-card-title text-text-primary font-semibold
                      group-hover:gradient-text transition-all duration-300">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2.5 py-1 rounded-full
                        bg-black/5 dark:bg-white/5 border border-brand-border text-text-secondary">
                        {item.industry}
                      </span>
                    </div>

                    <p className="text-small text-text-secondary leading-relaxed flex-1">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] px-2 py-0.5 rounded-full
                            bg-blue-500/10 text-blue-300 border border-blue-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                      {item.techStack.length > 4 && (
                        <span className="text-[10px] px-2 py-0.5 text-text-muted">
                          +{item.techStack.length - 4} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      {item.platforms.map((platform) => (
                        <span key={platform}>{platform}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-small font-semibold
                    text-blue-400 mt-2 group-hover:gap-2 transition-all duration-200
                    relative z-10">
                    Read case study
                    <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/portfolio"
            className="text-small text-text-secondary hover:text-text-primary
              flex items-center gap-2 transition-colors group"
          >
            View all projects
            <ArrowRight size={16}
              className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
