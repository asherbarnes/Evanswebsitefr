'use client'

export default function CTASection() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-form')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section 
      className="py-16 sm:py-20 lg:py-24 bg-cover bg-center bg-no-repeat text-white relative bg-gradient-to-r from-primary-600 to-primary-800"
      style={{ backgroundImage: 'url(/images/IMG_2943.jpeg)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary-600/85 to-primary-800/85"></div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
          Ready to Transform Your Lawn?
        </h2>
        <p className="text-lg sm:text-xl mb-8 text-primary-50">
          Join hundreds of satisfied customers who trust me with their lawn care needs. 
          Get started today with a free, no-obligation quote.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToContact}
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-primary-900 bg-white rounded-lg shadow-lg hover:bg-primary-50 transition-colors duration-200 transform hover:scale-105"
          >
            Get Your Free Quote
          </button>
          <a
            href="tel:+14068809784"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-primary-700 rounded-lg shadow-lg hover:bg-primary-600 transition-colors duration-200 border-2 border-white/20"
          >
            Call (406) 880-9784
          </a>
        </div>
      </div>
    </section>
  )
}
