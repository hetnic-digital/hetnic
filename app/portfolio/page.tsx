'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import GradientButton from '@/components/shared/GradientButton'
import { staggerContainer, fadeUpVariant, scaleInVariant } from '@/lib/utils'
import { portfolioItems } from '@/data/portfolio'

export default function PortfolioPage() {
  return (
    <main className="min-h-screen pt-24 lg:pt-28 pb-16 bg-brand-dark">

      {/* Hero Section */}
      <section className="pt-2 pb-12 lg:pt-4 lg:pb-14 bg-brand-dark">
        <div className="container-width">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto mb-10"
          >
            <motion.div variants={fadeUpVariant}>
              <span className="inline-flex items-center px-4 py-2 rounded-full
                bg-blue-500/10 border border-blue-500/20 text-blue-400 text-small font-medium">
                Recent Work
              </span>
            </motion.div>

            <SectionHeading
              title="Projects We've Built"
              highlightedWord="Built"
              subtitle="Explore a selection of our recent projects — frontend web apps, React Native mobile apps, UI/UX design, and AI-integrated applications."
              align="center"
            />
          </motion.div>

          {/* Portfolio Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 overflow-visible pt-2"
          >
            {portfolioItems.map((item) => (
              <motion.div
                key={item.id}
                variants={scaleInVariant}
                whileHover={{ y: -4 }}
                className="relative z-0 hover:z-30"
              >
                <Link href={`/portfolio/${item.slug}`}>
                  <div className="flex flex-col gap-4 p-6 rounded-2xl
                    bg-gradient-to-br from-brand-card to-brand-dark
                    border border-brand-border
                    hover:border-blue-500/40 hover:shadow-card-hover
                    transition-all duration-300 h-full cursor-pointer group
                    overflow-hidden relative"
                  >
                    {/* Background gradient accent */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}
                      opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                    {/* Content */}
                    <div className="relative z-10 flex flex-col gap-4 flex-1">

                      {/* Badge + Category */}
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex items-center px-2.5 py-1
                          rounded-full text-xs font-semibold
                          bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          Case Study
                        </span>
                        <span className="text-xs text-text-muted font-medium">
                          {item.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="text-2xl font-bold text-text-primary
                        group-hover:gradient-text transition-all duration-300">
                        {item.title}
                      </h2>

                      {/* Industry */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2.5 py-1 rounded-full
                          bg-white/5 border border-white/10 text-text-secondary">
                          {item.industry}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-small text-text-secondary leading-relaxed flex-1">
                        {item.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-1.5">
                        {item.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="text-[10px] px-2 py-0.5 rounded-full
                              bg-blue-500/10 text-blue-300 border border-blue-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                        {item.techStack.length > 5 && (
                          <span className="text-[10px] px-2 py-0.5 text-text-muted">
                            +{item.techStack.length - 5} more
                          </span>
                        )}
                      </div>

                      {/* Platforms */}
                      <div className="flex items-center gap-2 text-xs text-text-muted">
                        {item.platforms.map((platform) => (
                          <span key={platform}>{platform}</span>
                        ))}
                      </div>
                    </div>

                    {/* Learn More Link */}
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-brand-card">
        <div className="container-width">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="flex flex-col items-center text-center gap-6 max-w-2xl mx-auto"
          >
            <motion.h2 variants={fadeUpVariant}
              className="text-section font-bold text-text-primary">
              Interested in working <span className="gradient-text">together</span>?
            </motion.h2>
            <motion.p variants={fadeUpVariant}
              className="text-body-lg text-text-secondary">
              Let&apos;s discuss your project and how we can help bring your vision to life.
            </motion.p>
            <motion.div variants={fadeUpVariant}>
              <GradientButton href="/contact" size="lg">
                Start Your Project
              </GradientButton>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
