'use client'

export default function ShareSection() {
  const galleryImages = [
    { id: 1, aspect: 'aspect-[274/312]' },
    { id: 2, aspect: 'aspect-[274/382]' },
    { id: 3, aspect: 'aspect-[451/312]' },
    { id: 4, aspect: 'aspect-[295/392]' },
    { id: 5, aspect: 'aspect-[344/242]' },
    { id: 6, aspect: 'aspect-[178/242]' },
    { id: 7, aspect: 'aspect-[258/196]' },
    { id: 8, aspect: 'aspect-[290/348]' },
    { id: 9, aspect: 'aspect-[425/433]' },
    { id: 10, aspect: 'aspect-[381/323]' }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-xl font-medium text-gray-600 mb-4">
            Share your setup with
          </h3>
          <h2 className="text-4xl font-bold text-gray-900">
            #FuniroFurniture
          </h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {galleryImages.map((image) => (
            <div key={image.id} className={`${image.aspect} bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden group hover:scale-105 transition-transform duration-300`}>
              {/* Placeholder for gallery image */}
              <div className="w-full h-full flex items-center justify-center text-gray-500">
                <span className="text-xs font-medium">Setup {image.id}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-6">
            Join our community and share your beautiful furniture arrangements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
              Share Your Setup
            </button>
            <button className="border-2 border-gray-300 text-gray-700 font-semibold py-3 px-8 rounded-lg hover:border-gray-400 transition-colors">
              View Gallery
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
