'use client'
import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import GradientButton from '@/components/shared/GradientButton'
import StatCard from '@/components/shared/StatCard'
import { staggerContainer, fadeUpVariant } from '@/lib/utils'
import { STATS } from '@/lib/constants'

const highlights = [
  'AI-first and AI-ready application expertise',
  'End-to-end: design, development, deployment',
  'Strict NDA compliance and client confidentiality',
  'Agile delivery — on time, every time',
  'Post-launch support and maintenance',
]

export default function AboutPreview() {
  return (
    <section className="section-padding bg-brand-card relative z-10 overflow-visible">
      <div className="container-width overflow-visible">
        <div className="flex flex-col gap-12 lg:gap-16 overflow-visible">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Content */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="flex flex-col gap-6"
            >
              <SectionHeading
                badge="About Hetnic"
                title="A Team That Delivers"
                highlightedWord="Delivers"
                subtitle="Headquartered in Bhopal with a distributed team across India — building fast, scalable digital products for clients nationally and internationally."
                align="left"
              />

              <motion.ul
                variants={staggerContainer}
                className="flex flex-col gap-3"
              >
                {highlights.map((item) => (
                  <motion.li
                    key={item}
                    variants={fadeUpVariant}
                    className="flex items-start gap-3 text-small text-text-secondary"
                  >
                    <CheckCircle
                      size={18}
                      className="text-blue-400 shrink-0 mt-0.5"
                    />
                    {item}
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div variants={fadeUpVariant}>
                <GradientButton
                  href="/about"
                  variant="outline"
                  icon={<ArrowRight size={16} />}
                  iconPosition="right"
                >
                  Learn More About Us
                </GradientButton>
              </motion.div>
            </motion.div>

            {/* Right: Global note */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="p-6 lg:p-8 rounded-2xl border border-blue-500/20 
                bg-gradient-to-br from-blue-500/10 to-purple-500/10 
                flex flex-col gap-3"
            >
              <span className="text-small font-semibold text-text-primary">
                🌍 Serving Clients Globally
              </span>
              <p className="text-body text-text-secondary leading-relaxed">
                Headquartered in Bhopal, MP — with a distributed team across India
                delivering for local businesses, national organizations, and
                international clients.
              </p>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 overflow-visible pt-2"
          >
            {STATS.map(({ value, label }, index) => (
              <StatCard
                key={label}
                value={value}
                label={label}
                variant="default"
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
