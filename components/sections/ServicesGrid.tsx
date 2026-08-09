'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Globe, Smartphone, Palette, Cloud, Brain, 
  CreditCard, Layers, Monitor, ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import { staggerContainer, fadeUpVariant, scaleInVariant } from '@/lib/utils'
import { services } from '@/data/services'

const iconMap: Record<string, LucideIcon> = {
  Globe, Smartphone, Palette, Cloud, Brain,
  CreditCard, Layers, Monitor
}

export default function ServicesGrid() {
  return (
    <section className="section-padding bg-brand-dark relative z-10 overflow-visible">
      <div className="container-width overflow-visible">

        <SectionHeading
          badge="What We Do"
          title="Services We Offer"
          highlightedWord="Services"
          subtitle="End-to-end software development services tailored to your business needs — from design to deployment."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 overflow-visible pt-2"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Globe

            return (
              <motion.div
                key={service.id}
                variants={scaleInVariant}
                whileHover={{ y: -6 }}
                className="group relative z-0 hover:z-30"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="flex flex-col gap-4 p-6 rounded-2xl
                    bg-brand-card border border-brand-border
                    hover:border-blue-500/40 hover:shadow-card-hover
                    transition-all duration-300 h-full"
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} 
                    p-0.5 shrink-0`}>
                    <div className="w-full h-full rounded-[10px] bg-brand-card 
                      flex items-center justify-center">
                      <Icon size={22} className="text-blue-500 dark:text-blue-400" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-card-title text-text-primary font-semibold 
                    group-hover:gradient-text transition-all duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-small text-text-secondary leading-relaxed flex-1">
                    {service.shortDescription}
                  </p>

                  {/* Features preview */}
                  <ul className="flex flex-col gap-1.5">
                    {service.features.slice(0, 3).map((feature) => (
                      <li key={feature} 
                        className="text-xs text-text-muted flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full gradient-bg shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Arrow */}
                  <div className="flex items-center gap-1 text-xs font-medium 
                    text-blue-400 mt-2 group-hover:gap-2 transition-all duration-200">
                    Learn more
                    <ArrowRight size={14} />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/services"
            className="text-small text-text-secondary hover:text-text-primary 
              flex items-center gap-2 transition-colors group"
          >
            View all services
            <ArrowRight size={16} 
              className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
