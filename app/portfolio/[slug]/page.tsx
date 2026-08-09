'use client'
import { notFound, useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import GradientButton from '@/components/shared/GradientButton'
import { staggerContainer, fadeUpVariant, scaleInVariant } from '@/lib/utils'
import { portfolioItems } from '@/data/portfolio'

export default function PortfolioDetailPage() {
  const params = useParams<{ slug: string }>()
  const item = portfolioItems.find(p => p.slug === params.slug)

  if (!item) {
    notFound()
  }

  const relatedProjects = portfolioItems.filter(p => p.id !== item.id).slice(0, 2)

  return (
    <main className="min-h-screen pt-24 lg:pt-28 pb-16 bg-brand-dark">

      {/* Hero Section */}
      <section className="pt-2 pb-12 lg:pt-4 lg:pb-14 bg-brand-dark">
        <div className="container-width">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8 max-w-4xl"
          >
            {/* Breadcrumb */}
            <motion.div variants={fadeUpVariant} className="flex items-center gap-2">
              <Link href="/portfolio" className="text-small text-text-secondary hover:text-text-primary
                transition-colors">Portfolio</Link>
              <span className="text-text-muted">/</span>
              <span className="text-small text-blue-400 font-medium">{item.title}</span>
            </motion.div>

            {/* Title & Meta */}
            <motion.div variants={fadeUpVariant} className="flex flex-col gap-4">
              <h1 className="text-hero font-black text-text-primary leading-tight">
                {item.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center px-3 py-1.5 rounded-full
                  text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {item.category}
                </span>
                <span className="text-small text-text-secondary">
                  {item.industry}
                </span>
              </div>
              <p className="text-body-lg text-text-secondary max-w-2xl">
                {item.longDescription}
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeUpVariant}>
              <GradientButton href="/contact" size="lg">
                Discuss Your Project
              </GradientButton>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section-padding bg-brand-card">
        <div className="container-width">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              variants={scaleInVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-3 p-6 rounded-2xl bg-brand-dark border border-brand-border"
            >
              <span className="text-xs text-text-muted font-semibold uppercase tracking-wider">
                Category
              </span>
              <span className="text-2xl font-bold gradient-text">
                {item.category}
              </span>
            </motion.div>

            <motion.div
              variants={scaleInVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-3 p-6 rounded-2xl bg-brand-dark border border-brand-border"
            >
              <span className="text-xs text-text-muted font-semibold uppercase tracking-wider">
                Industry
              </span>
              <span className="text-2xl font-bold text-text-primary">
                {item.industry}
              </span>
            </motion.div>

            <motion.div
              variants={scaleInVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-3 p-6 rounded-2xl bg-brand-dark border border-brand-border"
            >
              <span className="text-xs text-text-muted font-semibold uppercase tracking-wider">
                Platforms
              </span>
              <span className="text-lg font-bold text-text-primary">
                {item.platforms.join(', ')}
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-brand-dark">
        <div className="container-width">
          <SectionHeading
            title="Key Features"
            highlightedWord="Features"
            align="center"
            className="mb-12"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {item.features.map((feature) => (
              <motion.div
                key={feature}
                variants={fadeUpVariant}
                className="flex items-start gap-3 p-4 rounded-2xl
                  bg-brand-card border border-brand-border
                  hover:border-blue-500/40 transition-colors duration-200"
              >
                <CheckCircle size={18} className="text-blue-400 shrink-0 mt-0.5" />
                <span className="text-body text-text-secondary">
                  {feature}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="section-padding bg-brand-card">
        <div className="container-width">
          <SectionHeading
            title="Technologies Used"
            highlightedWord="Technologies"
            align="center"
            className="mb-12"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="flex flex-wrap justify-center gap-3"
          >
            {item.techStack.map((tech) => (
              <motion.div
                key={tech}
                variants={scaleInVariant}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center px-4 py-2 rounded-full
                  bg-brand-dark border border-brand-border
                  hover:border-blue-500/40 transition-all duration-200
                  text-small font-medium text-text-secondary"
              >
                {tech}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="section-padding bg-brand-dark">
          <div className="container-width">
            <SectionHeading
              title="Other Projects"
              highlightedWord="Projects"
              align="center"
              className="mb-12"
            />

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {relatedProjects.map((project) => (
                <motion.div key={project.id} variants={scaleInVariant}>
                  <Link href={`/portfolio/${project.slug}`}>
                    <div className="flex flex-col gap-4 p-6 rounded-2xl
                      bg-brand-card border border-brand-border
                      hover:border-blue-500/40 hover:shadow-card-hover
                      transition-all duration-300 cursor-pointer group h-full"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full
                          text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          Case Study
                        </span>
                        <span className="text-xs text-text-muted">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="text-card-title text-text-primary font-semibold
                        group-hover:gradient-text transition-all duration-300">
                        {project.title}
                      </h3>
                      <p className="text-small text-text-secondary flex-1 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-1 text-small font-semibold
                        text-blue-400 mt-2 group-hover:gap-2 transition-all duration-200">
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
      )}

      {/* Final CTA */}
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
              Ready to <span className="gradient-text">build something</span> similar?
            </motion.h2>
            <motion.p variants={fadeUpVariant}
              className="text-body-lg text-text-secondary">
              Let&apos;s work together to create a product that delivers real results for your business.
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
