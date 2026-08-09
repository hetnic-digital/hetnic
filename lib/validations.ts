import { z } from 'zod'

export const contactFormSchema = z.object({
  name: z.string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z.string()
    .email('Please enter a valid email address')
    .min(5, 'Email must be at least 5 characters'),
  phone: z.string()
    .regex(/^[\d\s\-\+\(\)]+$/, 'Please enter a valid phone number')
    .optional()
    .or(z.literal('')),
  company: z.string()
    .max(100, 'Company name must be less than 100 characters')
    .optional()
    .or(z.literal('')),
  projectType: z.enum(
    ['web-app', 'mobile-app', 'saas-platform', 'ui-ux-design', 'ai-integration', 'other'],
    { error: 'Please select a project type' }
  ),
  budget: z.enum(
    ['under-50k', '50k-100k', '100k-250k', '250k-500k', 'over-500k', 'not-sure'],
    { error: 'Please select a budget range' }
  ),
  message: z.string()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message must be less than 2000 characters'),
  agreeToTerms: z.boolean()
    .refine(val => val === true, {
      message: 'You must agree to the terms and conditions'
    }),
})

export type ContactFormData = z.infer<typeof contactFormSchema>

export const newsletterSchema = z.object({
  email: z.string()
    .email('Please enter a valid email address')
    .min(5, 'Email must be at least 5 characters'),
})

export type NewsletterData = z.infer<typeof newsletterSchema>
