import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow group">
      <div className="aspect-[3/2] overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">{product.category}</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-6 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-black text-gray-900">${product.price}</span>
          <Link 
            to={`/product/${product.id}`}
            className="flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-600 transition"
          >
            Details <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
