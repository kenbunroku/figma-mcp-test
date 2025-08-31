'use client'

import { ArrowRight, ChevronRight } from 'lucide-react'

export default function Inspirations() {
  const inspirations = [
    {
      id: 1,
      title: 'Inner Peace',
      category: 'Bed Room',
      number: '01',
      image: '/api/placeholder/404/582'
    },
    {
      id: 2,
      title: 'Modern Living',
      category: 'Living Room',
      number: '02',
      image: '/api/placeholder/372/486'
    },
    {
      id: 3,
      title: 'Cozy Dining',
      category: 'Dining Room',
      number: '03',
      image: '/api/placeholder/372/486'
    }
  ]

  return (
    <section className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              50+ Beautiful rooms{' '}
              <span className="block">inspiration</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our designer already made a lot of beautiful prototipe of rooms that inspire you
            </p>
            <button className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors flex items-center space-x-2">
              <span>Explore More</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Gallery */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {inspirations.map((inspiration, index) => (
                <div key={inspiration.id} className="relative group">
                  <div className="aspect-[4/5] bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    {/* Placeholder for inspiration image */}
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      <span className="text-sm font-medium">{inspiration.title}</span>
                    </div>
                  </div>

                  {/* Content Overlay for first item */}
                  {index === 0 && (
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-sm font-medium text-gray-600">
                            {inspiration.number}
                          </span>
                          <div className="w-6 h-px bg-gray-400"></div>
                          <span className="text-sm font-medium text-gray-600">
                            {inspiration.category}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {inspiration.title}
                        </h3>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center mt-6 space-x-2">
              <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
              <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            </div>

            {/* Navigation Arrow */}
            <button className="absolute top-1/2 -right-6 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
              <ChevronRight className="w-6 h-6 text-amber-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
