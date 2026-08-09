'use client'
import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import GradientButton from '@/components/shared/GradientButton'
import { fadeUpVariant, staggerContainer } from '@/lib/utils'

export default function CTASection() {
  return (
    <section className="section-padding bg-brand-card relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[600px] h-[300px] bg-blue-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="container-width relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-col items-center text-center gap-8 max-w-3xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={fadeUpVariant}>
            <span className="inline-flex items-center gap-2 px-4 py-2
              rounded-full bg-blue-500/10 border border-blue-500/20
              text-blue-400 text-small font-medium">
              <Zap size={14} />
              Ready to get started?
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2 variants={fadeUpVariant}
            className="text-section font-bold text-text-primary leading-tight">
            Let&apos;s <span className="gradient-text">Build Something</span> Amazing Together
          </motion.h2>

          {/* Subheading */}
          <motion.p variants={fadeUpVariant}
            className="text-body-lg text-text-secondary max-w-2xl">
            Whether you&apos;re a startup launching your first product or an enterprise scaling 
            at speed, we&apos;re here to turn your vision into reality. Let&apos;s talk about your project.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeUpVariant}
            className="flex flex-col sm:flex-row items-center gap-4">
            <GradientButton
              href="/contact"
              size="lg"
              icon={<ArrowRight size={18} />}
              iconPosition="right"
            >
              Start Your Project
            </GradientButton>
            <GradientButton
              href="mailto:hetnicdigital@gmail.com"
              size="lg"
              variant="outline"
            >
              Email Us
            </GradientButton>
          </motion.div>

          {/* Trust Badge */}
          <motion.div variants={fadeUpVariant}
            className="flex items-center gap-2 text-small text-text-secondary
              pt-6 border-t border-brand-border mt-6">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            Typical response time: 24 hours
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
