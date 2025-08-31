'use client'

export default function BrowseRange() {
  const categories = [
    {
      name: 'Living',
      image: '/api/placeholder/400/500',
      description: 'Comfortable living room furniture'
    },
    {
      name: 'Dining',
      image: '/api/placeholder/400/500',
      description: 'Elegant dining room collections'
    },
    {
      name: 'Bedroom',
      image: '/api/placeholder/400/500',
      description: 'Peaceful bedroom essentials'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Browse The Range
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <div className="aspect-[4/5] bg-gradient-to-br from-gray-200 to-gray-300 group-hover:scale-105 transition-transform duration-300">
                  {/* Placeholder for category image */}
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    <span className="text-lg font-medium">{category.name}</span>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 text-center group-hover:text-amber-600 transition-colors">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
