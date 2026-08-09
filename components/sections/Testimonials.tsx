'use client'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import SectionHeading from '@/components/shared/SectionHeading'
import { staggerContainer, scaleInVariant } from '@/lib/utils'
import { testimonials } from '@/data/testimonials'

export default function Testimonials() {
  return (
    <section className="section-padding bg-brand-dark relative z-10 overflow-visible">
      <div className="container-width overflow-visible">

        <SectionHeading
          badge="Client Feedback"
          title="What Our Clients Say"
          highlightedWord="Say"
          subtitle="Anonymous feedback from clients we've partnered with — focused on outcomes, quality, and delivery."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-visible pt-2"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={scaleInVariant}
              whileHover={{ y: -4 }}
              className="relative z-0 hover:z-20 flex flex-col gap-6 p-6 rounded-2xl
                bg-brand-card border border-brand-border
                hover:border-blue-500/40 hover:shadow-card-hover
                transition-all duration-300 h-full"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full
                  bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
                  {testimonial.responseType}
                </span>
              </div>

              <p className="text-small text-text-secondary leading-relaxed
                italic flex-1">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
