'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity -ml-8 sm:-ml-12 lg:-ml-16">
            <Image
              src="/images/transparent-logo.png"
              alt="Grizzly Lawn"
              width={180}
              height={60}
              className="h-10 w-auto"
              priority
            />
            <span className="text-xl sm:text-2xl font-bold text-primary-600">Grizzly Lawn</span>
          </Link>
          
          <div className="flex items-center space-x-6 pr-4 sm:pr-6 lg:pr-8">
            <Link
              href="/"
              className={`text-base font-medium transition-colors ${
                pathname === '/'
                  ? 'text-primary-600 border-b-2 border-primary-600 pb-1'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              Home
            </Link>
            <Link
              href="/past-work"
              className={`text-base font-medium transition-colors ${
                pathname === '/past-work'
                  ? 'text-primary-600 border-b-2 border-primary-600 pb-1'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              Past Work
            </Link>
            <Link
              href="/about"
              className={`text-base font-medium transition-colors ${
                pathname === '/about'
                  ? 'text-primary-600 border-b-2 border-primary-600 pb-1'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={`text-base font-medium transition-colors ${
                pathname === '/contact'
                  ? 'text-primary-600 border-b-2 border-primary-600 pb-1'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
