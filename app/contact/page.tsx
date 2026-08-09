'use client'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import ContactForm from '@/components/sections/ContactForm'
import SectionHeading from '@/components/shared/SectionHeading'
import { staggerContainer, fadeUpVariant } from '@/lib/utils'
import { COMPANY_EMAIL, COMPANY_PHONE, COMPANY_LOCATION } from '@/lib/constants'

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: COMPANY_EMAIL,
    href: `mailto:${COMPANY_EMAIL}`,
    description: 'Typical response time: 24 hours'
  },
  {
    icon: Phone,
    label: 'Phone',
    value: COMPANY_PHONE,
    href: `tel:${COMPANY_PHONE}`,
    description: 'Available Mon-Fri, 10am-6pm IST'
  },
  {
    icon: MapPin,
    label: 'Location',
    value: COMPANY_LOCATION,
    href: '#',
    description: 'Bhopal, Madhya Pradesh, India'
  },
]

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-24 lg:pt-28 pb-16 bg-brand-dark">
      <div className="container-width">

        {/* Page Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center gap-5 pt-2 lg:pt-4 mb-12 max-w-3xl mx-auto"
        >
          <motion.div variants={fadeUpVariant}>
            <span className="inline-flex items-center px-4 py-2 rounded-full
              bg-blue-500/10 border border-blue-500/20 text-blue-400 text-small font-medium">
              Get In Touch
            </span>
          </motion.div>

          <SectionHeading
            title="Let's Talk About Your Project"
            highlightedWord="Project"
            subtitle="Have a question or ready to start building? We'd love to hear from you. Get in touch and let's create something amazing together."
            align="center"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {/* Contact Methods */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-1 flex flex-col gap-4"
          >
            {contactMethods.map(({ icon: Icon, label, value, href, description }) => (
              <motion.a
                key={label}
                variants={fadeUpVariant}
                href={href}
                className="flex flex-col gap-2 p-4 rounded-2xl bg-brand-card
                  border border-brand-border hover:border-blue-500/40
                  hover:shadow-card-hover transition-all duration-300 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 
                    border border-blue-500/20 flex items-center justify-center
                    group-hover:bg-blue-500/20 transition-colors">
                    <Icon size={18} className="text-blue-400" />
                  </div>
                  <span className="text-small font-semibold text-text-primary">
                    {label}
                  </span>
                </div>
                <span className="text-small text-text-secondary">
                  {value}
                </span>
                <span className="text-xs text-text-muted">
                  {description}
                </span>
              </motion.a>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="p-8 rounded-2xl bg-brand-card border border-brand-border">
              <h2 className="text-2xl font-bold text-text-primary mb-6">Send us a message</h2>
              <ContactForm submitTo="api" />
            </div>
          </motion.div>
        </div>

        {/* FAQ or Additional Info */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 
            to-purple-500/10 border border-blue-500/20">
            <motion.div variants={fadeUpVariant} className="flex items-start gap-3">
              <Send size={20} className="text-blue-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-small font-medium text-text-primary mb-1">
                  Quick response guaranteed
                </p>
                <p className="text-small text-text-secondary">
                  Our team reviews every inquiry within 24 hours. For urgent matters,
                  feel free to call or email directly.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
