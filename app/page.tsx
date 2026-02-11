import Hero from '@/components/Hero'
import LawnMowingSection from '@/components/LawnMowingSection'
import WhyChooseUs from '@/components/WhyChooseUs'
import Testimonials from '@/components/Testimonials'
import CTASection from '@/components/CTASection'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <LawnMowingSection />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
      <ContactForm />
      <Footer />
    </main>
  )
}
