export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      location: 'Missoula, MT',
      rating: 5,
      text: 'Outstanding service! They\'ve been taking care of our lawn for over a year, and it looks better than ever. Professional, reliable, and always on time.',
    },
    {
      name: 'Michael Chen',
      location: 'Lolo, MT',
      rating: 5,
      text: 'I was hesitant to hire a lawn service, but these guys exceeded my expectations. The attention to detail is remarkable, and they really care about the quality of their work.',
    },
    {
      name: 'Emily Rodriguez',
      location: 'Frenchtown, MT',
      rating: 5,
      text: 'Best decision I made this year! My lawn has never looked this good. The team is friendly, trustworthy, and always leaves everything spotless.',
    },
    {
      name: 'David Thompson',
      location: 'Missoula, MT',
      rating: 5,
      text: 'Consistent, professional service at a fair price. They show up when they say they will, and the results speak for themselves. Highly recommend!',
    },
  ]

  return (
    <section 
      className="py-16 sm:py-20 lg:py-24 bg-cover bg-center bg-no-repeat relative bg-gray-50"
      style={{ backgroundImage: 'url(/images/IMG_2942.jpeg)' }}
    >
      <div className="absolute inset-0 bg-gray-50/95"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it—hear from satisfied customers in your neighborhood.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 sm:p-8 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">&ldquo;{testimonial.text}&rdquo;</p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
