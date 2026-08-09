'use client'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Globe, Smartphone, Brain } from 'lucide-react'
import GradientButton from '@/components/shared/GradientButton'
import { STATS } from '@/lib/constants'
import { fadeUpVariant, staggerContainer } from '@/lib/utils'
import StatCard from '@/components/shared/StatCard'

const floatingCards = [
  { icon: Globe, label: 'Web Apps', color: 'from-blue-500/20 to-cyan-500/20', border: 'border-blue-500/30', delay: 0 },
  { icon: Smartphone, label: 'Mobile Apps', color: 'from-purple-500/20 to-pink-500/20', border: 'border-purple-500/30', delay: 0.2 },
  { icon: Brain, label: 'AI Integration', color: 'from-violet-500/20 to-purple-500/20', border: 'border-violet-500/30', delay: 0.4 },
  { icon: Zap, label: 'SaaS & PaaS', color: 'from-green-500/20 to-emerald-500/20', border: 'border-green-500/30', delay: 0.6 },
]

export default function Hero() {
  return (
    <section className="relative z-0 min-h-screen flex items-center justify-center">

      {/* Background Effects — overflow clipped here so hover lifts below aren't clipped */}
      <div className="absolute inset-0 bg-brand-dark overflow-hidden pointer-events-none">
        {/* Gradient Blobs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] 
          bg-blue-600/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] 
          bg-purple-600/10 rounded-full blur-[120px] animate-pulse-slow" 
          style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
          w-[600px] h-[300px] bg-blue-500/5 rounded-full blur-[80px]" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 
          bg-gradient-to-t from-brand-dark to-transparent" />
      </div>

      {/* Main Content */}
      <div className="container-width relative z-10 pt-24 pb-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center gap-6 max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={fadeUpVariant}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
              bg-blue-500/10 border border-blue-500/20 text-blue-400 text-small font-medium">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              Bhopal HQ · Serving Clients Globally
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            variants={fadeUpVariant}
            className="text-hero font-black text-text-primary leading-tight"
          >
            We Build{' '}
            <span className="gradient-text">Fast, Scalable</span>
            <br />
            Digital Solutions
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            variants={fadeUpVariant}
            className="text-body-lg text-text-secondary max-w-2xl"
          >
            From responsive web apps and cross-platform mobile applications 
            to AI-integrated SaaS platforms — we deliver complete digital 
            products that perform at scale.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={fadeUpVariant}
            className="flex flex-col sm:flex-row items-center gap-4 mt-2"
          >
            <GradientButton 
              href="/contact" 
              size="lg"
              icon={<ArrowRight size={18} />}
              iconPosition="right"
            >
              Start Your Project
            </GradientButton>
            <GradientButton 
              href="/portfolio" 
              size="lg"
              variant="ghost"
            >
              View Our Work
            </GradientButton>
          </motion.div>

          {/* Floating Tech Cards */}
          <motion.div 
            variants={fadeUpVariant}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 w-full max-w-2xl"
          >
            {floatingCards.map(({ icon: Icon, label, color, border, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + delay, duration: 0.5 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl 
                  bg-gradient-to-br ${color} border ${border}
                  backdrop-blur-sm cursor-default relative z-0 hover:z-20`}
              >
                <Icon size={22} className="text-blue-600 dark:text-white" />
                <span className="text-xs font-medium text-text-primary dark:text-white/80 text-center leading-tight">
                  {label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats Row */}
          <motion.div
            variants={fadeUpVariant}
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 xs:gap-2.5 sm:gap-3 lg:gap-4 mt-8 sm:mt-10 
              w-full max-w-4xl pt-8 sm:pt-10 border-t border-brand-border/50"
          >
            {STATS.map(({ value, label }, index) => (
              <StatCard
                key={label}
                value={value}
                label={label}
                variant="hero"
                index={index}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
