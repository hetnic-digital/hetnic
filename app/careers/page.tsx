'use client'
import { motion } from 'framer-motion'
import { Briefcase, MapPin, Users, Zap, Heart } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import GradientButton from '@/components/shared/GradientButton'
import { staggerContainer, fadeUpVariant, scaleInVariant } from '@/lib/utils'

const benefits = [
  { icon: Zap, title: 'Fast-Paced Startup Culture', description: 'Work on cutting-edge technologies and ship features quickly.' },
  { icon: Users, title: 'Collaborative Team', description: 'Grow alongside passionate developers, designers, and strategists.' },
  { icon: Heart, title: 'Work-Life Balance', description: 'Flexible work hours, remote options, and generous leave policies.' },
  { icon: Briefcase, title: 'Professional Growth', description: 'Regular training, learning budget, and career development opportunities.' },
]

const openPositions = [
  {
    id: 1,
    title: 'React Developer',
    level: 'Senior',
    location: 'Bhopal',
    type: 'Full-time',
    description: 'Build scalable web applications using React, Next.js, and TypeScript.'
  },
  {
    id: 2,
    title: 'React Native Developer',
    level: 'Mid-level',
    location: 'Bhopal',
    type: 'Full-time',
    description: 'Develop cross-platform mobile apps for iOS and Android using React Native.'
  },
  {
    id: 3,
    title: 'Node.js Backend Developer',
    level: 'Senior',
    location: 'Bhopal',
    type: 'Full-time',
    description: 'Design and build robust backend APIs and services using Node.js and Express.'
  },
  {
    id: 4,
    title: 'UI/UX Designer',
    level: 'Mid-level',
    location: 'Bhopal',
    type: 'Full-time',
    description: 'Create beautiful, user-centered interfaces for web and mobile applications.'
  },
]

export default function CareersPage() {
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
                We&apos;re Hiring
              </span>
            </motion.div>

            <SectionHeading
              title="Join the Hetnic Team"
              highlightedWord="Team"
              subtitle="Help us build fast, scalable digital solutions for clients around the world. We're looking for talented developers, designers, and builders."
              align="center"
            />
          </motion.div>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="section-padding bg-brand-card">
        <div className="container-width">
          <SectionHeading
            title="Why Join Hetnic"
            highlightedWord="Soft"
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
            {benefits.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                variants={scaleInVariant}
                whileHover={{ y: -4 }}
                className="flex flex-col gap-4 p-6 rounded-2xl
                  bg-brand-dark border border-brand-border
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

      {/* Open Positions Section */}
      <section className="section-padding bg-brand-dark">
        <div className="container-width">
          <SectionHeading
            title="Open Positions"
            highlightedWord="Positions"
            subtitle="Check out our current openings and apply if you're interested."
            align="center"
            className="mb-12"
          />

          {openPositions.length > 0 ? (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="flex flex-col gap-4"
            >
              {openPositions.map((position) => (
                <motion.div
                  key={position.id}
                  variants={fadeUpVariant}
                  whileHover={{ x: 4 }}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between
                    gap-4 p-6 rounded-2xl bg-brand-card border border-brand-border
                    hover:border-blue-500/40 hover:shadow-card-hover
                    transition-all duration-300 group"
                >
                  <div className="flex-1">
                    <h3 className="text-card-title font-semibold text-text-primary
                      group-hover:gradient-text transition-all duration-300 mb-2">
                      {position.title}
                    </h3>
                    <p className="text-small text-text-secondary mb-3">
                      {position.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full
                        text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {position.level}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-text-muted">
                        <MapPin size={12} />
                        {position.location}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-text-muted">
                        <Briefcase size={12} />
                        {position.type}
                      </div>
                    </div>
                  </div>
                  <GradientButton
                    href={`mailto:hetnicdigital@gmail.com?subject=Application for ${position.title}`}
                    variant="outline"
                    size="sm"
                  >
                    Apply Now
                  </GradientButton>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center p-12 rounded-2xl bg-brand-card border border-brand-border"
            >
              <p className="text-body text-text-secondary mb-4">
                We don&apos;t have any open positions right now, but we&apos;re always interested in hearing from talented people.
              </p>
              <GradientButton href="mailto:hetnicdigital@gmail.com">
                Send Your Resume
              </GradientButton>
            </motion.div>
          )}
        </div>
      </section>

      {/* Culture Section */}
      <section className="section-padding bg-brand-card">
        <div className="container-width">
          <SectionHeading
            title="Our Culture"
            highlightedWord="Culture"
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
            {[
              { title: 'Innovation', description: 'We stay on top of the latest technologies and methodologies.' },
              { title: 'Quality', description: 'We take pride in every project we deliver and its impact.' },
              { title: 'Community', description: 'We support each other and grow together as a team.' },
            ].map(({ title, description }) => (
              <motion.div
                key={title}
                variants={scaleInVariant}
                className="flex flex-col gap-3 p-6 rounded-2xl bg-brand-dark border border-brand-border"
              >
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

      {/* Final CTA */}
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
              Don&apos;t see your role? Let&apos;s <span className="gradient-text">talk</span>
            </motion.h2>
            <motion.p variants={fadeUpVariant}
              className="text-body-lg text-text-secondary">
              We&apos;re always looking for talented individuals. Send us your resume and let&apos;s discuss opportunities.
            </motion.p>
            <motion.div variants={fadeUpVariant}>
              <GradientButton href="mailto:hetnicdigital@gmail.com" size="lg">
              hetnicdigital@gmail.com
              </GradientButton>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
