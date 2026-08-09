'use client'
import { notFound, useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Globe, Smartphone, Palette, Cloud, Brain,
  CreditCard, Layers, Monitor, ArrowRight, CheckCircle, Zap,
  type LucideIcon,
} from 'lucide-react'
import Link from 'next/link'
import SectionHeading from '@/components/shared/SectionHeading'
import GradientButton from '@/components/shared/GradientButton'
import { staggerContainer, fadeUpVariant, scaleInVariant } from '@/lib/utils'
import { services } from '@/data/services'

const iconMap: Record<string, LucideIcon> = {
  Globe, Smartphone, Palette, Cloud, Brain,
  CreditCard, Layers, Monitor
}

export default function ServiceDetailPage() {
  const params = useParams<{ slug: string }>()
  const service = services.find(s => s.slug === params.slug)

  if (!service) {
    notFound()
  }

  const Icon = iconMap[service.icon] || Globe
  const relatedServices = services.filter(s => s.id !== service.id).slice(0, 3)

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
              <Link href="/services" className="text-small text-text-secondary hover:text-text-primary
                transition-colors">Services</Link>
              <span className="text-text-muted">/</span>
              <span className="text-small text-blue-400 font-medium">{service.title}</span>
            </motion.div>

            {/* Icon & Title */}
            <motion.div variants={fadeUpVariant} className="flex flex-col gap-4">
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.color}
                p-0.5 shrink-0`}>
                <div className="w-full h-full rounded-[14px] bg-brand-dark
                  flex items-center justify-center">
                  <Icon size={40} className="text-blue-500 dark:text-blue-400" />
                </div>
              </div>
              <h1 className="text-hero font-black text-text-primary leading-tight">
                {service.title}
              </h1>
              <p className="text-body-lg text-text-secondary max-w-2xl">
                {service.description}
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeUpVariant}>
              <GradientButton href={`/contact?service=${service.slug}`} size="lg">
                Get a Quote
              </GradientButton>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-brand-card">
        <div className="container-width">
          <SectionHeading
            title="What's Included"
            highlightedWord="Included"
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
            {service.features.map((feature) => (
              <motion.div
                key={feature}
                variants={fadeUpVariant}
                className="flex items-start gap-4 p-4 rounded-2xl
                  bg-brand-dark border border-brand-border
                  hover:border-blue-500/40 transition-colors duration-200"
              >
                <CheckCircle size={20} className="text-blue-400 shrink-0 mt-0.5" />
                <span className="text-body text-text-secondary">
                  {feature}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="section-padding bg-brand-dark">
        <div className="container-width">
          <SectionHeading
            title="Technologies We Use"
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
            {service.technologies.map((tech) => (
              <motion.div
                key={tech}
                variants={scaleInVariant}
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-2 px-4 py-2 rounded-2xl
                  bg-brand-card border border-brand-border
                  hover:border-blue-500/40 transition-all duration-200
                  text-small font-medium text-text-secondary"
              >
                <Zap size={14} className="text-blue-400" />
                {tech}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-brand-card">
        <div className="container-width">
          <SectionHeading
            title="How We Deliver"
            highlightedWord="Deliver"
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
            <motion.div
              variants={fadeUpVariant}
              className="flex flex-col gap-4 p-6 rounded-2xl
                bg-brand-dark border border-brand-border"
            >
              <span className="text-2xl font-black gradient-text">01</span>
              <h3 className="text-card-title font-semibold text-text-primary">
                Discovery & Planning
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                We understand your unique requirements, business goals, and target audience through detailed consultation.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              className="flex flex-col gap-4 p-6 rounded-2xl
                bg-brand-dark border border-brand-border"
            >
              <span className="text-2xl font-black gradient-text">02</span>
              <h3 className="text-card-title font-semibold text-text-primary">
                Design & Architecture
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                Our team designs intuitive interfaces and scalable architectures tailored to your specific needs.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              className="flex flex-col gap-4 p-6 rounded-2xl
                bg-brand-dark border border-brand-border"
            >
              <span className="text-2xl font-black gradient-text">03</span>
              <h3 className="text-card-title font-semibold text-text-primary">
                Development & Build
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                We build your solution using best practices, clean code, and cutting-edge technologies with regular updates.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              className="flex flex-col gap-4 p-6 rounded-2xl
                bg-brand-dark border border-brand-border"
            >
              <span className="text-2xl font-black gradient-text">04</span>
              <h3 className="text-card-title font-semibold text-text-primary">
                Testing & Launch
              </h3>
              <p className="text-small text-text-secondary leading-relaxed">
                Rigorous QA testing, performance optimization, and seamless deployment to production with monitoring.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Related Services */}
      <section className="section-padding bg-brand-dark">
        <div className="container-width">
          <SectionHeading
            title="Other Services"
            highlightedWord="Services"
            align="center"
            className="mb-12"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {relatedServices.map((relService) => {
              const RelIcon = iconMap[relService.icon] || Globe

              return (
                <motion.div key={relService.id} variants={scaleInVariant}>
                  <Link href={`/services/${relService.slug}`}>
                    <div className="flex flex-col gap-4 p-6 rounded-2xl
                      bg-brand-card border border-brand-border
                      hover:border-blue-500/40 hover:shadow-card-hover
                      transition-all duration-300 cursor-pointer group h-full"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${relService.color}
                        p-0.5 shrink-0`}>
                        <div className="w-full h-full rounded-[10px] bg-brand-dark
                          flex items-center justify-center">
                          <RelIcon size={20} className="text-blue-500 dark:text-blue-400" />
                        </div>
                      </div>
                      <h3 className="text-card-title text-text-primary font-semibold
                        group-hover:gradient-text transition-all duration-300">
                        {relService.title}
                      </h3>
                      <p className="text-small text-text-secondary flex-1 leading-relaxed">
                        {relService.shortDescription}
                      </p>
                      <div className="flex items-center gap-1 text-xs font-medium
                        text-blue-400 mt-2 group-hover:gap-2 transition-all duration-200">
                        Learn more
                        <ArrowRight size={12} />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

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
              Ready to bring your idea to <span className="gradient-text">life</span>?
            </motion.h2>
            <motion.p variants={fadeUpVariant}
              className="text-body-lg text-text-secondary">
              Let&apos;s discuss how {service.title.toLowerCase()} can help your business grow and succeed.
            </motion.p>
            <motion.div variants={fadeUpVariant}>
              <GradientButton href="/contact" size="lg">
                Start a Conversation
              </GradientButton>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
