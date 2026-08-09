import Hero from '@/components/sections/Hero'
import AboutPreview from '@/components/sections/AboutPreview'
import ServicesGrid from '@/components/sections/ServicesGrid'
import TechStack from '@/components/sections/TechStack'
import PortfolioShowcase from '@/components/sections/PortfolioShowcase'
import ProcessSteps from '@/components/sections/ProcessSteps'
import Testimonials from '@/components/sections/Testimonials'
import CTASection from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesGrid />
      <TechStack />
      <PortfolioShowcase />
      <ProcessSteps />
      <Testimonials />
      <CTASection />
    </>
  )
}
