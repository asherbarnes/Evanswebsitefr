'use client'

import Image from 'next/image'

export default function AboutUs() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">
          <div className="flex-shrink-0">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/owner.jpg"
                alt="Evan Pyron - Owner, Grizzly Lawn"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 384px"
                priority
              />
            </div>
          </div>

          <div className="prose prose-lg max-w-none flex-1">
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            I run a locally owned lawn mowing and lawn care business proudly serving Missoula, Montana. 
            I'm <strong>Evan Pyron</strong>, a Hellgate High School graduate and Montana Grizzlies 
            football commit, and my company is built on the same values that define Montana athletics: hard work, 
            discipline, and reliability.
          </p>

          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            Growing up in Missoula, I understand what local homeowners need—dependable service, honest pricing, 
            and results you can see. What started as a way to serve the community and build something meaningful has 
            grown into a trusted local lawn care service focused on quality and consistency.
          </p>

          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            As an athlete, I bring a strong work ethic and attention to detail to every job. Whether it's weekly 
            lawn mowing, trimming, edging, or seasonal cleanup, I treat every yard like it's my own. I show up on 
            time, communicate clearly, and get the job done right.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            I'm proud to support my local community and grateful for the opportunity to serve fellow Missoula 
            residents. When you choose me, you're not just hiring a lawn service—you're supporting a local, 
            hardworking Montana business.
          </p>
          </div>
        </div>
      </div>
    </section>
  )
}
