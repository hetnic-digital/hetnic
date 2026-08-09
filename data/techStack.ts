import { TechStackItem } from '@/types'

export const techStack: TechStackItem[] = [
  { name: 'React', category: 'Frontend', color: '#61DAFB' },
  { name: 'Next.js', category: 'Frontend', color: '#ffffff' },
  { name: 'Angular', category: 'Frontend', color: '#DD0031' },
  { name: 'JavaScript', category: 'Frontend', color: '#F7DF1E' },
  { name: 'TypeScript', category: 'Frontend', color: '#3178C6' },
  { name: 'RxJS', category: 'Frontend', color: '#B7178C' },
  { name: 'NgRx', category: 'Frontend', color: '#BA2BD2' },
  { name: 'Vite', category: 'Tools', color: '#646CFF' },
  { name: 'Node.js', category: 'Backend', color: '#339933' },
  { name: 'Express.js', category: 'Backend', color: '#ffffff' },
  { name: 'MongoDB', category: 'Database', color: '#47A248' },
  { name: 'PostgreSQL', category: 'Database', color: '#4169E1' },
  { name: 'React Native', category: 'Mobile', color: '#61DAFB' },
  { name: 'Expo', category: 'Mobile', color: '#ffffff' },
  { name: 'Tailwind CSS', category: 'Styling', color: '#06B6D4' },
  { name: 'Bootstrap', category: 'Styling', color: '#7952B3' },
  { name: 'Material UI', category: 'Styling', color: '#007FFF' },
  { name: 'Framer Motion', category: 'Tools', color: '#FF4D9D' },
  { name: 'Stripe', category: 'Payments', color: '#635BFF' },
  { name: 'PayPal', category: 'Payments', color: '#003087' },
  { name: 'Razorpay', category: 'Payments', color: '#3395FF' },
  { name: 'OpenAI', category: 'Tools', color: '#10A37F' },
]

export const techCategories = [
  'All',
  'Frontend',
  'Backend',
  'Mobile',
  'Database',
  'Styling',
  'Payments',
  'Tools',
] as const
