"use client";

export default function HeroBanner() {
  return (
    <section className="relative bg-gradient-to-r from-blue-400 to-blue-600 min-h-[600px] flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <div className="bg-amber-50 p-8 rounded-2xl shadow-xl">
            {/* New Arrival Badge */}
            <div className="inline-block bg-amber-600 text-white px-4 py-2 rounded-full text-sm font-semibold tracking-wider mb-6">
              New Arrival
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl font-bold text-amber-600 leading-tight mb-6">
              Discover Our <span className="block">New Collection</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis.
            </p>

            {/* CTA Button */}
            <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-12 rounded-lg transition-colors duration-200 transform hover:scale-105">
              BUY NOW
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-white/20 to-transparent"></div>
    </section>
  );
}
