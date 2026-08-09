'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Globe, Smartphone, Palette, Cloud, Brain,
  CreditCard, Layers, Monitor, ArrowRight, CheckCircle,
  type LucideIcon,
} from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import GradientButton from '@/components/shared/GradientButton'
import { staggerContainer, fadeUpVariant, scaleInVariant } from '@/lib/utils'
import { services } from '@/data/services'

const iconMap: Record<string, LucideIcon> = {
  Globe, Smartphone, Palette, Cloud, Brain,
  CreditCard, Layers, Monitor
}

export default function ServicesPage() {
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
                Our Expertise
              </span>
            </motion.div>

            <SectionHeading
              title="Services We Offer"
              highlightedWord="Services"
              subtitle="End-to-end software development — from concept and design to launch and beyond. Whatever your project needs, we have the expertise to deliver."
              align="center"
            />
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Globe

              return (
                <motion.div
                  key={service.id}
                  variants={scaleInVariant}
                  whileHover={{ y: -4 }}
                >
                  <Link href={`/services/${service.slug}`}>
                    <div className="flex flex-col gap-6 p-8 rounded-2xl
                      bg-gradient-to-br from-brand-card to-brand-dark
                      border border-brand-border
                      hover:border-blue-500/40 hover:shadow-card-hover
                      transition-all duration-300 h-full cursor-pointer group"
                    >
                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.color}
                        p-0.5 shrink-0`}>
                        <div className="w-full h-full rounded-[10px] bg-brand-card
                          flex items-center justify-center">
                          <Icon size={28} className="text-blue-500 dark:text-blue-400" />
                        </div>
                      </div>

                      {/* Title & Description */}
                      <div className="flex flex-col gap-3">
                        <h2 className="text-2xl font-bold text-text-primary
                          group-hover:gradient-text transition-all duration-300">
                          {service.title}
                        </h2>
                        <p className="text-body text-text-secondary leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      {/* Features */}
                      <ul className="flex flex-col gap-2">
                        {service.features.map((feature) => (
                          <li key={feature}
                            className="flex items-center gap-2.5 text-small text-text-secondary">
                            <CheckCircle size={16} className="text-blue-400 shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-brand-border">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2.5 py-1 rounded-full
                              bg-blue-500/10 text-blue-300 border border-blue-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="flex items-center gap-1 text-small font-semibold
                        text-blue-400 mt-2 group-hover:gap-2 transition-all duration-200">
                        Learn more
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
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
              Ready to <span className="gradient-text">get started</span>?
            </motion.h2>
            <motion.p variants={fadeUpVariant}
              className="text-body-lg text-text-secondary">
              Choose the service that fits your needs and let&apos;s build something amazing together.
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
