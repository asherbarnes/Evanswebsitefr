import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <Image
              src="/images/colored-logo.png"
              alt="Grizzly Lawn"
              width={200}
              height={70}
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-400">
              Professional lawn mowing and maintenance services you can trust. 
              Licensed, insured, and committed to excellence.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="tel:+14068809784" className="hover:text-white transition-colors">
                  📞 (406) 880-9784
                </a>
              </li>
              <li>
                <a href="mailto:pyronevan@gmail.com" className="hover:text-white transition-colors">
                  ✉️ pyronevan@gmail.com
                </a>
              </li>
              <li className="mt-4">
                <p className="text-white font-semibold">Business Hours:</p>
                <p className="text-gray-400">Monday - Friday: 7:00 AM - 6:00 PM</p>
                <p className="text-gray-400">Saturday: 8:00 AM - 4:00 PM</p>
                <p className="text-gray-400">Sunday: Closed</p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Service Areas</h3>
            <p className="text-gray-400 mb-2">
              Serving the greater Missoula Montana area including:
            </p>
            <p className="text-gray-400 text-sm">
              Missoula, Lolo, Frenchtown, Stevensville, Hamilton, and surrounding communities
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Grizzly Lawn. All rights reserved.</p>
          <p className="mt-2">Licensed & Insured | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  )
}
