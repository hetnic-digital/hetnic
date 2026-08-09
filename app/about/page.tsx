'use client'
import { motion } from 'framer-motion'
import { Users, Zap, Target, Award } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import GradientButton from '@/components/shared/GradientButton'
import { staggerContainer, fadeUpVariant, scaleInVariant } from '@/lib/utils'
import { STATS, COMPANY_NAME, COMPANY_LOCATION, COMPANY_FOUNDED } from '@/lib/constants'
import StatCard from '@/components/shared/StatCard'

const values = [
  {
    icon: Target,
    title: 'Quality First',
    description: 'Every line of code, every design pixel, every interaction is built with excellence in mind.'
  },
  {
    icon: Users,
    title: 'Client Partnership',
    description: 'We don\'t just build for you — we build with you. Your success is our success.'
  },
  {
    icon: Zap,
    title: 'Fast & Agile',
    description: 'Quick turnarounds, efficient processes, and flexibility to adapt to changing requirements.'
  },
  {
    icon: Award,
    title: 'Expertise',
    description: 'Deep knowledge across multiple technologies and domains, backed by years of real-world experience.'
  },
]

const highlights = [
  'AI-first and AI-ready application expertise',
  'End-to-end design, development, and deployment',
  'Strict NDA compliance and client confidentiality',
  'Agile delivery with transparent communication',
  'Post-launch support and continuous improvement',
  'Cross-platform expertise: web, mobile, desktop',
  'MERN, MEAN, and modern JavaScript stack proficiency',
  'Frontend-focused and full-stack development capabilities',
]

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24 lg:pt-28 pb-16 bg-brand-dark">

      {/* Hero Section */}
      <section className="pt-2 pb-12 lg:pt-4 lg:pb-14 bg-brand-dark">
        <div className="container-width">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center gap-5 max-w-3xl mx-auto"
          >
            <motion.div variants={fadeUpVariant}>
              <span className="inline-flex items-center px-4 py-2 rounded-full
                bg-blue-500/10 border border-blue-500/20 text-blue-400 text-small font-medium">
                Our Story
              </span>
            </motion.div>

            <SectionHeading
              title="Building Digital Solutions Since 2023"
              highlightedWord="Digital Solutions"
              subtitle={`${COMPANY_NAME} is a software development company dedicated to creating fast, scalable, and innovative digital products. Headquartered in Bhopal, Madhya Pradesh — building for clients nationally and internationally.`}
              align="center"
            />
          </motion.div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="section-padding bg-brand-card">
        <div className="container-width">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="flex flex-col gap-6"
            >
              <h2 className="text-3xl font-bold text-text-primary">
                Who We Are
              </h2>

              <p className="text-body text-text-secondary leading-relaxed">
                Hetnic is a software development company of passionate developers,
                designers, and strategists. Headquartered in Bhopal, Madhya Pradesh,
                we work with clients across India and internationally. We specialize in
                building fast, scalable, and modern digital solutions for businesses of all sizes.
              </p>

              <p className="text-body text-text-secondary leading-relaxed">
                From responsive web frontends and design systems to AI-integrated interfaces
                and cross-platform experiences — we have the expertise to bring your vision to life.
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  { label: 'Founded', value: COMPANY_FOUNDED },
                  { label: 'Headquarters', value: COMPANY_LOCATION },
                ].map(({ label, value }) => (
                  <motion.div
                    key={label}
                    variants={fadeUpVariant}
                    className="flex flex-col gap-1 p-3 xs:p-4 rounded-2xl 
                      bg-brand-dark border border-brand-border hover:border-blue-500/40 
                      transition-colors duration-200"
                  >
                    <span className="text-xs text-text-muted font-semibold uppercase tracking-wider">
                      {label}
                    </span>
                    <span className="text-small font-semibold text-text-primary">
                      {value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right: Stats */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6"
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

      {/* Values Section */}
      <section className="section-padding bg-brand-dark">
        <div className="container-width">
          <SectionHeading
            title="Our Values"
            highlightedWord="Values"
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
            {values.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                variants={scaleInVariant}
                whileHover={{ y: -4 }}
                className="flex flex-col gap-4 p-6 rounded-2xl
                  bg-brand-card border border-brand-border
                  hover:border-blue-500/40 hover:shadow-card-hover
                  transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-500/10
                  border border-blue-500/20 flex items-center justify-center">
                  <Icon size={20} className="text-blue-400" />
                </div>
                <h3 className="text-card-title font-semibold text-text-primary">
                  {title}
                </h3>
                <p className="text-small text-text-secondary leading-relaxed">
                  {description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="section-padding bg-brand-card">
        <div className="container-width">
          <SectionHeading
            title="What Makes Us Different"
            highlightedWord="Different"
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
            {highlights.map((highlight) => (
              <motion.div
                key={highlight}
                variants={fadeUpVariant}
                className="flex items-start gap-3 p-4 rounded-2xl
                  bg-brand-dark border border-brand-border
                  hover:border-blue-500/40 transition-colors duration-200"
              >
                <span className="w-1.5 h-1.5 rounded-full gradient-bg shrink-0 mt-2" />
                <span className="text-body text-text-secondary">
                  {highlight}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-brand-dark">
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
              Ready to <span className="gradient-text">work with us</span>?
            </motion.h2>
            <motion.p variants={fadeUpVariant}
              className="text-body-lg text-text-secondary">
              Whether you&apos;re a startup or an established business, we&apos;re here to help you build amazing digital products.
            </motion.p>
            <motion.div variants={fadeUpVariant}>
              <GradientButton href="/contact" size="lg">
                Let&apos;s Talk
              </GradientButton>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
