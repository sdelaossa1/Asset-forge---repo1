import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Layout } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-1.5 rounded-lg group-hover:rotate-6 transition-transform">
            <Layout className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black text-gray-900 tracking-tight">AssetForge</span>
        </Link>
        <div className="hidden md:flex gap-10 text-gray-500 font-bold text-sm uppercase tracking-widest">
          <Link to="/templates" className="hover:text-blue-600 transition">Templates</Link>
          <Link to="/about" className="hover:text-blue-600 transition">Our Story</Link>
          <Link to="/faq" className="hover:text-blue-600 transition">FAQ</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/templates" className="hidden sm:block bg-gray-50 text-gray-900 px-5 py-2 rounded-xl font-bold border border-gray-100 hover:bg-gray-100 transition text-sm">
            Browse All
          </Link>
          <button className="p-2 text-gray-600 hover:text-blue-600 transition relative">
            <ShoppingCart className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  )
}
