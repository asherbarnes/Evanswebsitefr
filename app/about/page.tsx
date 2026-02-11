import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              About Us
            </h1>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              We're a locally owned lawn mowing and lawn care business proudly serving Missoula, Montana. 
              Founded and operated by <strong>Evan Pyron</strong>, a Hellgate High School graduate and Montana Grizzlies 
              football commit, our company is built on the same values that define Montana athletics: hard work, 
              discipline, and reliability.
            </p>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Growing up in Missoula, Evan understands what local homeowners need—dependable service, honest pricing, 
              and results you can see. What started as a way to serve the community and build something meaningful has 
              grown into a trusted local lawn care service focused on quality and consistency.
            </p>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              As an athlete, Evan brings a strong work ethic and attention to detail to every job. Whether it's weekly 
              lawn mowing, trimming, edging, or seasonal cleanup, we treat every yard like it's our own. We show up on 
              time, communicate clearly, and get the job done right.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              We're proud to support our local community and grateful for the opportunity to serve fellow Missoula 
              residents. When you choose us, you're not just hiring a lawn service—you're supporting a local, 
              hardworking Montana business.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
