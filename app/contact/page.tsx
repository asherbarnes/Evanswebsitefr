import Footer from '@/components/Footer'

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Contact Us
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Get in touch with us to schedule a free quote or ask any questions about our services.
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-8 sm:p-12 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Phone */}
              <div className="text-center md:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Phone</h2>
                <a
                  href="tel:+14068809784"
                  className="text-xl text-primary-600 hover:text-primary-700 transition-colors font-medium block mb-2"
                >
                  (406) 880-9784
                </a>
                <p className="text-gray-600">
                  Call us during business hours for immediate assistance
                </p>
              </div>

              {/* Email */}
              <div className="text-center md:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-3">Email</h2>
                <a
                  href="mailto:pyronevan@gmail.com"
                  className="text-xl text-primary-600 hover:text-primary-700 transition-colors font-medium block mb-2 break-all"
                >
                  pyronevan@gmail.com
                </a>
                <p className="text-gray-600">
                  Send us an email and we'll respond within 24 hours
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Business Hours</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center sm:text-left">
                <div>
                  <p className="text-gray-700 font-medium">Monday - Friday</p>
                  <p className="text-gray-600">7:00 AM - 6:00 PM</p>
                </div>
                <div>
                  <p className="text-gray-700 font-medium">Saturday</p>
                  <p className="text-gray-600">8:00 AM - 4:00 PM</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-gray-700 font-medium">Sunday</p>
                  <p className="text-gray-600">Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
