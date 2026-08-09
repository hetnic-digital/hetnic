'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { ContactFormData, contactFormSchema } from '@/lib/validations'
import GradientButton from '@/components/shared/GradientButton'
import { fadeUpVariant, staggerContainer } from '@/lib/utils'
import { AlertCircle, CheckCircle } from 'lucide-react'

interface ContactFormProps {
  submitTo?: 'email' | 'api'
}

export default function ContactForm({ submitTo = 'api' }: ContactFormProps) {
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      projectType: 'other',
      budget: 'not-sure',
      message: '',
      agreeToTerms: false,
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    try {
      setSubmitStatus('loading')
      setErrorMessage('')

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to submit form')
      }

      setSubmitStatus('success')
      reset()
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } catch (error) {
      setSubmitStatus('error')
      setErrorMessage(
        error instanceof Error ? error.message : 'An error occurred'
      )
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

  // submitTo reserved for future email-client fallback
  void submitTo

  return (
    <motion.form
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6 max-w-2xl mx-auto"
    >
      {/* Name */}
      <motion.div variants={fadeUpVariant} className="flex flex-col gap-2">
        <label htmlFor="name" className="text-small font-medium text-text-primary">
          Full Name *
        </label>
        <input
          {...register('name')}
          id="name"
          type="text"
          placeholder="Your name"
          className="px-4 py-3 rounded-xl bg-brand-dark border border-brand-border
            text-text-primary placeholder:text-text-muted
            focus:outline-none focus:border-blue-500/40 focus:ring-2 
            focus:ring-blue-500/20 transition-all duration-200"
        />
        {errors.name && (
          <span className="text-xs text-red-400">{errors.name.message}</span>
        )}
      </motion.div>

      {/* Email */}
      <motion.div variants={fadeUpVariant} className="flex flex-col gap-2">
        <label htmlFor="email" className="text-small font-medium text-text-primary">
          Email Address *
        </label>
        <input
          {...register('email')}
          id="email"
          type="email"
          placeholder="you@example.com"
          className="px-4 py-3 rounded-xl bg-brand-dark border border-brand-border
            text-text-primary placeholder:text-text-muted
            focus:outline-none focus:border-blue-500/40 focus:ring-2 
            focus:ring-blue-500/20 transition-all duration-200"
        />
        {errors.email && (
          <span className="text-xs text-red-400">{errors.email.message}</span>
        )}
      </motion.div>

      {/* Two Column Row */}
      <motion.div variants={fadeUpVariant} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Phone */}
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-small font-medium text-text-primary">
            Phone Number
          </label>
          <input
            {...register('phone')}
            id="phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
            className="px-4 py-3 rounded-xl bg-brand-dark border border-brand-border
              text-text-primary placeholder:text-text-muted
              focus:outline-none focus:border-blue-500/40 focus:ring-2 
              focus:ring-blue-500/20 transition-all duration-200"
          />
          {errors.phone && (
            <span className="text-xs text-red-400">{errors.phone.message}</span>
          )}
        </div>

        {/* Company */}
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-small font-medium text-text-primary">
            Company / Startup
          </label>
          <input
            {...register('company')}
            id="company"
            type="text"
            placeholder="Your company name"
            className="px-4 py-3 rounded-xl bg-brand-dark border border-brand-border
              text-text-primary placeholder:text-text-muted
              focus:outline-none focus:border-blue-500/40 focus:ring-2 
              focus:ring-blue-500/20 transition-all duration-200"
          />
          {errors.company && (
            <span className="text-xs text-red-400">{errors.company.message}</span>
          )}
        </div>
      </motion.div>

      {/* Project Type */}
      <motion.div variants={fadeUpVariant} className="flex flex-col gap-2">
        <label htmlFor="projectType" className="text-small font-medium text-text-primary">
          Project Type *
        </label>
        <select
          {...register('projectType')}
          id="projectType"
          className="px-4 py-3 pr-10 rounded-xl bg-brand-dark border border-brand-border
  text-text-primary placeholder:text-text-muted
  focus:outline-none focus:border-blue-500/40 focus:ring-2 
  focus:ring-blue-500/20 transition-all duration-200 cursor-pointer
  appearance-none bg-no-repeat bg-right-4"
        >
          <option value="web-app">Web Application</option>
          <option value="mobile-app">Mobile App (iOS/Android)</option>
          <option value="saas-platform">SaaS / PaaS Platform</option>
          <option value="ui-ux-design">UI/UX Design</option>
          <option value="ai-integration">AI Integration</option>
          <option value="other">Other</option>
        </select>
        {errors.projectType && (
          <span className="text-xs text-red-400">{errors.projectType.message}</span>
        )}
      </motion.div>

      {/* Budget */}
      <motion.div variants={fadeUpVariant} className="flex flex-col gap-2">
        <label htmlFor="budget" className="text-small font-medium text-text-primary">
          Budget Range *
        </label>
        <select
          {...register('budget')}
          id="budget"
          className="px-4 py-3 pr-10 rounded-xl bg-brand-dark border border-brand-border
          text-text-primary placeholder:text-text-muted
          focus:outline-none focus:border-blue-500/40 focus:ring-2 
          focus:ring-blue-500/20 transition-all duration-200 cursor-pointer
          appearance-none bg-no-repeat bg-right-4"
        >
          <option value="under-50k">Under ₹50,000</option>
          <option value="50k-100k">₹50,000 - ₹100,000</option>
          <option value="100k-250k">₹100,000 - ₹250,000</option>
          <option value="250k-500k">₹250,000 - ₹500,000</option>
          <option value="over-500k">Over ₹500,000</option>
          <option value="not-sure">Not sure yet</option>
        </select>
        {errors.budget && (
          <span className="text-xs text-red-400">{errors.budget.message}</span>
        )}
      </motion.div>

      {/* Message */}
      <motion.div variants={fadeUpVariant} className="flex flex-col gap-2">
        <label htmlFor="message" className="text-small font-medium text-text-primary">
          Project Details / Message *
        </label>
        <textarea
          {...register('message')}
          id="message"
          placeholder="Tell us about your project..."
          rows={5}
          className="px-4 py-3 rounded-xl bg-brand-dark border border-brand-border
            text-text-primary placeholder:text-text-muted
            focus:outline-none focus:border-blue-500/40 focus:ring-2 
            focus:ring-blue-500/20 transition-all duration-200 resize-none"
        />
        {errors.message && (
          <span className="text-xs text-red-400">{errors.message.message}</span>
        )}
      </motion.div>

      {/* Checkbox */}
      <motion.div variants={fadeUpVariant} className="flex items-start gap-3">
        <input
          {...register('agreeToTerms')}
          id="agreeToTerms"
          type="checkbox"
          className="w-4 h-4 rounded border border-brand-border bg-brand-dark
            text-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer mt-1"
        />
        <label htmlFor="agreeToTerms" className="text-small text-text-secondary">
          I agree to the <a href="#" className="text-blue-400 hover:text-blue-300">terms</a> and <a href="#" className="text-blue-400 hover:text-blue-300">privacy policy</a>
        </label>
      </motion.div>
      {errors.agreeToTerms && (
        <motion.span variants={fadeUpVariant} className="text-xs text-red-400">
          {errors.agreeToTerms.message}
        </motion.span>
      )}

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <motion.div
          variants={fadeUpVariant}
          className="p-4 rounded-xl bg-green-500/10 border border-green-500/30
            flex items-start gap-3 text-green-400 text-small"
        >
          <CheckCircle size={18} className="shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Success!</p>
            <p className="text-green-300/80">We&apos;ll be in touch within 24 hours.</p>
          </div>
        </motion.div>
      )}

      {submitStatus === 'error' && (
        <motion.div
          variants={fadeUpVariant}
          className="p-4 rounded-xl bg-red-500/10 border border-red-500/30
            flex items-start gap-3 text-red-400 text-small"
        >
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Error</p>
            <p className="text-red-300/80">{errorMessage}</p>
          </div>
        </motion.div>
      )}

      {/* Submit Button */}
      <motion.div variants={fadeUpVariant}>
        <GradientButton
          type="submit"
          size="lg"
          fullWidth
          loading={isSubmitting || submitStatus === 'loading'}
          disabled={isSubmitting || submitStatus === 'loading'}
        >
          {submitStatus === 'loading' ? 'Sending...' : 'Send Message'}
        </GradientButton>
      </motion.div>

      <motion.p
        variants={fadeUpVariant}
        className="text-xs text-text-muted text-center"
      >
        We respect your privacy. Unsubscribe at any time.
      </motion.p>
    </motion.form>
  )
}
