'use client'

import Image from 'next/image'

export default function Hero() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-form')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section 
      className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: 'url(/images/IMG_2937.jpeg), linear-gradient(to bottom right, rgb(22, 163, 74), rgb(21, 128, 61))',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black/50 bg-gradient-to-br from-primary-900/70 to-primary-800/70"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="text-center">
          <div className="mb-8 flex justify-center">
            <Image
              src="/images/transparent-logo.png"
              alt="Grizzly Lawn"
              width={400}
              height={133}
              className="h-32 sm:h-40 md:h-48 lg:h-56 w-auto"
              priority
            />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Professional Lawn Care
            <span className="block text-primary-200 mt-2">You Can Trust</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto text-primary-50">
            Transform your outdoor space with our expert lawn mowing and maintenance services. 
            Licensed, insured, and committed to excellence.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-primary-900 bg-white rounded-lg shadow-lg hover:bg-primary-50 transition-colors duration-200 transform hover:scale-105"
            >
              Get a Free Quote
            </button>
            <a
              href="tel:+14068809784"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-primary-700 rounded-lg shadow-lg hover:bg-primary-600 transition-colors duration-200 border-2 border-white/20"
            >
              Call Now: (406) 880-9784
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
