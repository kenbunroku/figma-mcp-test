'use client'

import { Heart, Share2, BarChart3 } from 'lucide-react'

interface Product {
  id: number
  name: string
  description: string
  price: number
  originalPrice?: number
  discount?: number
  isNew?: boolean
  image: string
}

export default function OurProducts() {
  const products: Product[] = [
    {
      id: 1,
      name: 'Syltherine',
      description: 'Stylish cafe chair',
      price: 2500000,
      originalPrice: 3500000,
      discount: 30,
      image: '/api/placeholder/285/301'
    },
    {
      id: 2,
      name: 'Leviosa',
      description: 'Stylish cafe chair',
      price: 2500000,
      image: '/api/placeholder/285/301'
    },
    {
      id: 3,
      name: 'Lolito',
      description: 'Luxury big sofa',
      price: 7000000,
      originalPrice: 14000000,
      discount: 50,
      image: '/api/placeholder/285/301'
    },
    {
      id: 4,
      name: 'Respira',
      description: 'Outdoor bar table and stool',
      price: 500000,
      isNew: true,
      image: '/api/placeholder/285/301'
    },
    {
      id: 5,
      name: 'Grifo',
      description: 'Night lamp',
      price: 1500000,
      image: '/api/placeholder/285/301'
    },
    {
      id: 6,
      name: 'Muggo',
      description: 'Small mug',
      price: 150000,
      isNew: true,
      image: '/api/placeholder/285/301'
    },
    {
      id: 7,
      name: 'Pingky',
      description: 'Cute bed set',
      price: 7000000,
      originalPrice: 14000000,
      discount: 50,
      image: '/api/placeholder/285/301'
    },
    {
      id: 8,
      name: 'Potty',
      description: 'Minimalist flower pot',
      price: 500000,
      isNew: true,
      image: '/api/placeholder/285/301'
    }
  ]

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Our Products
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {products.map((product) => (
            <div key={product.id} className="group relative">
              {/* Product Image */}
              <div className="relative overflow-hidden rounded-lg mb-4">
                <div className="aspect-[285/301] bg-gradient-to-br from-gray-200 to-gray-300 group-hover:scale-105 transition-transform duration-300">
                  {/* Placeholder for product image */}
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    <span className="text-sm font-medium">{product.name}</span>
                  </div>
                </div>

                {/* Product Labels */}
                {product.discount && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white text-sm font-medium px-3 py-1 rounded-full">
                    -{product.discount}%
                  </div>
                )}
                {product.isNew && (
                  <div className="absolute top-4 right-4 bg-green-500 text-white text-sm font-medium px-3 py-1 rounded-full">
                    New
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <button className="bg-white text-amber-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                      Add to cart
                    </button>
                    <div className="flex space-x-4 text-white">
                      <button className="flex items-center space-x-2 hover:text-amber-400 transition-colors">
                        <Share2 className="w-4 h-4" />
                        <span className="text-sm">Share</span>
                      </button>
                      <button className="flex items-center space-x-2 hover:text-amber-400 transition-colors">
                        <BarChart3 className="w-4 h-4" />
                        <span className="text-sm">Compare</span>
                      </button>
                      <button className="flex items-center space-x-2 hover:text-amber-400 transition-colors">
                        <Heart className="w-4 h-4" />
                        <span className="text-sm">Like</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {product.description}
                </p>
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-semibold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-gray-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        <div className="text-center">
          <button className="border-2 border-amber-600 text-amber-600 px-8 py-3 rounded-lg font-semibold hover:bg-amber-600 hover:text-white transition-colors">
            Show More
          </button>
        </div>
      </div>
    </section>
  )
}
