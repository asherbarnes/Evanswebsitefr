export default function LawnMowingSection() {
  const services = [
    {
      title: 'Regular Mowing',
      description: 'Consistent weekly or bi-weekly service to keep your lawn looking pristine throughout the season.',
      icon: '✂️',
    },
    {
      title: 'Edge Trimming',
      description: 'Clean, professional edges along sidewalks, driveways, and garden beds for that polished finish.',
      icon: '🌿',
    },
    {
      title: 'Debris Removal',
      description: 'Complete cleanup of grass clippings, leaves, and yard waste to maintain a tidy appearance.',
      icon: '🍃',
    },
    {
      title: 'Seasonal Cleanup',
      description: 'Comprehensive spring and fall cleanup services to prepare your lawn for seasonal changes.',
      icon: '🍂',
    },
  ]

  return (
    <section 
      className="py-16 sm:py-20 lg:py-24 bg-cover bg-center bg-no-repeat relative bg-white"
      style={{ backgroundImage: 'url(/images/IMG_2939.jpeg)' }}
    >
      <div className="absolute inset-0 bg-white/90"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Expert Lawn Mowing Services
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Professional lawn mowing tailored to your property's needs. 
            We combine precision cutting with consistent service to give you a lawn you can be proud of.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
