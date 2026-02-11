export default function WhyChooseUs() {
  const features = [
    {
      title: 'Licensed & Insured',
      description: 'Fully licensed and insured for your peace of mind. We carry comprehensive liability insurance.',
      icon: '✓',
    },
    {
      title: 'Reliable Service',
      description: 'Count on us to show up on time, every time. Consistent service you can depend on season after season.',
      icon: '✓',
    },
    {
      title: 'Local Experts',
      description: 'Deep knowledge of local grass types, soil conditions, and seasonal care requirements in your area.',
      icon: '✓',
    },
    {
      title: 'Quality Equipment',
      description: 'Professional-grade mowers and tools maintained to the highest standards for superior results.',
      icon: '✓',
    },
    {
      title: 'Satisfaction Guaranteed',
      description: 'We stand behind our work. If you\'re not happy, we\'ll make it right—no questions asked.',
      icon: '✓',
    },
    {
      title: 'Flexible Scheduling',
      description: 'We work around your schedule. Regular service plans that fit your lifestyle and budget.',
      icon: '✓',
    },
  ]

  return (
    <section 
      className="py-16 sm:py-20 lg:py-24 bg-cover bg-center bg-no-repeat relative bg-gradient-to-b from-primary-50 to-white"
      style={{ backgroundImage: 'url(/images/IMG_2940.jpeg)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary-50/95 to-white/95"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            We're not just another lawn care company. We're your neighbors, committed to delivering 
            exceptional service and building lasting relationships with every client.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {feature.icon}
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
