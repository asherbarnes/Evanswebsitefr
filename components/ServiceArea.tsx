export default function ServiceArea() {
  const areas = [
    'Missoula',
    'Lolo',
    'Frenchtown',
    'Stevensville',
    'Hamilton',
    'Bonner',
    'Clinton',
    'East Missoula',
    'Hellgate Canyon',
    'Orchard Homes',
    'Fort Missoula',
    'West Riverside',
  ]

  return (
    <section 
      className="py-16 sm:py-20 lg:py-24 bg-cover bg-center bg-no-repeat relative bg-white"
      style={{ backgroundImage: 'url(/images/IMG_2941.jpeg)' }}
    >
      <div className="absolute inset-0 bg-white/92"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Service Areas
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Proudly serving the greater Missoula Montana area and surrounding communities. 
            Don't see your city listed? Give us a call—we may still service your area!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {areas.map((area, index) => (
              <div
                key={index}
                className="bg-primary-50 border-2 border-primary-200 rounded-lg p-4 text-center hover:bg-primary-100 hover:border-primary-400 transition-colors duration-200"
              >
                <span className="text-lg font-semibold text-gray-900">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
