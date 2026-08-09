export interface NavLink {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  icon: string
}

export interface Stat {
  value: string
  label: string
}

export interface Service {
  id: string
  slug: string
  title: string
  shortDescription: string
  description: string
  icon: string
  features: string[]
  technologies: string[]
  color: string
}

export interface TechStackItem {
  name: string
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Styling' | 'Payments' | 'Database' | 'Tools'
  icon?: string
  color: string
}

export interface PortfolioItem {
  id: string
  slug: string
  title: string
  industry: string
  category: string
  description: string
  longDescription: string
  techStack: string[]
  features: string[]
  platforms: string[]
  image?: string
  gradient: string
}

export interface Testimonial {
  id: string
  responseType: string
  quote: string
  rating: number
}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  onClick?: () => void
  href?: string
  className?: string
  disabled?: boolean
  loading?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}
