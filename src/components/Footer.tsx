'use client'

import { ArrowRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="font-bold text-2xl text-gray-900">Funiro.</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              400 University Drive Suite 200 Coral Gables,<br />
              FL 33134 USA
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-amber-600 transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-600 hover:text-amber-600 transition-colors">Shop</a></li>
              <li><a href="#" className="text-gray-600 hover:text-amber-600 transition-colors">About</a></li>
              <li><a href="#" className="text-gray-600 hover:text-amber-600 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Help</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-amber-600 transition-colors">Payment Options</a></li>
              <li><a href="#" className="text-gray-600 hover:text-amber-600 transition-colors">Returns</a></li>
              <li><a href="#" className="text-gray-600 hover:text-amber-600 transition-colors">Privacy Policies</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Newsletter</h3>
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter Your Email Address"
                  className="w-full px-4 py-3 border-b border-gray-300 focus:border-amber-600 outline-none text-sm bg-transparent"
                />
              </div>
              <button className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center space-x-2">
                <span>SUBSCRIBE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              2023 Funiro. All rights reserved
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm">Terms</a>
              <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm">Privacy</a>
              <a href="#" className="text-gray-600 hover:text-amber-600 transition-colors text-sm">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
