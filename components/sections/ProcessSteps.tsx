'use client'
import { motion } from 'framer-motion'
import { 
  Lightbulb, Pencil, Code, Rocket, Headphones
} from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import { staggerContainer, fadeUpVariant } from '@/lib/utils'

const processSteps = [
  {
    id: 1,
    icon: Lightbulb,
    title: 'Discovery & Planning',
    description: 'We understand your vision, requirements, and goals through detailed consultation and research.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 2,
    icon: Pencil,
    title: 'Design & Strategy',
    description: 'Craft intuitive, beautiful designs and define a scalable technical architecture for your project.',
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 3,
    icon: Code,
    title: 'Development & Build',
    description: 'Build your application using cutting-edge technologies, following best practices and clean code principles.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 4,
    icon: Rocket,
    title: 'Testing & Launch',
    description: 'Rigorous QA testing, performance optimization, and seamless deployment to production.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 5,
    icon: Headphones,
    title: 'Support & Maintenance',
    description: 'Ongoing support, bug fixes, feature updates, and continuous improvement after launch.',
    color: 'from-violet-500 to-purple-500'
  },
]

export default function ProcessSteps() {
  return (
    <section className="section-padding bg-brand-card">
      <div className="container-width">

        <SectionHeading
          badge="How We Work"
          title="Our Process"
          highlightedWord="Process"
          subtitle="A structured, transparent approach to delivering your digital solution — from concept to deployment."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="relative"
        >
          {/* Desktop Timeline Line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5
            bg-gradient-to-r from-blue-500/0 via-blue-500/40 to-blue-500/0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, index) => {
              const Icon = step.icon

              return (
                <motion.div
                  key={step.id}
                  variants={fadeUpVariant}
                  className="flex flex-col items-center text-center relative"
                >
                  {/* Circle Number/Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color}
                      p-0.5 mb-6 shrink-0 relative z-10
                      flex items-center justify-center shadow-glow`}
                  >
                    <div className="w-full h-full rounded-full bg-brand-card
                      flex items-center justify-center">
                      <Icon size={28} className="text-blue-500 dark:text-blue-400" />
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-card-title text-text-primary font-semibold">
                      {step.title}
                    </h3>
                    <p className="text-small text-text-secondary leading-relaxed
                      max-w-xs">
                      {step.description}
                    </p>
                  </div>

                  {/* Step Number */}
                  <span className="text-xs text-text-muted font-semibold mt-4">
                    STEP {String(step.id).padStart(2, '0')}
                  </span>

                  {/* Mobile vertical divider */}
                  {index < processSteps.length - 1 && (
                    <div className="lg:hidden w-0.5 h-12 bg-gradient-to-b
                      from-blue-500/40 to-transparent mt-6 mb-2" />
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
