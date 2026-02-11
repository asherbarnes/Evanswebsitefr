import Footer from '@/components/Footer'

const images = [
  '/images/IMG_2937.jpeg',
  '/images/IMG_2938.jpeg',
  '/images/IMG_2939.jpeg',
  '/images/IMG_2940.jpeg',
  '/images/IMG_2941.jpeg',
  '/images/IMG_2942.jpeg',
  '/images/IMG_2943.jpeg',
  '/images/IMG_2944.jpeg',
  '/images/IMG_2945.jpeg',
  '/images/IMG_2946.jpeg',
  '/images/IMG_2947.jpeg',
  '/images/IMG_2948.jpeg',
  '/images/IMG_2949.jpeg',
  '/images/IMG_2950.jpeg',
  '/images/IMG_2951.jpeg',
  '/images/IMG_2952.jpeg',
  '/images/IMG_2953.jpeg',
  '/images/IMG_2954.jpeg',
  '/images/IMG_2955.jpeg',
]

export default function PastWorkPage() {
  return (
    <main className="min-h-screen">
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Past Work
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Take a look at some of our recent lawn care projects. We take pride in delivering 
              exceptional results for every property we service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((src, index) => (
              <div
                key={index}
                className="relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 group"
              >
                <img
                  src={src}
                  alt={`Lawn care project ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
