import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckCircle, Download } from 'lucide-react'
import { products } from '../data/products'

export default function Success() {
  const [searchParams] = useSearchParams()
  const productId = searchParams.get('product')
  const product = products.find(p => p.id === productId)

  return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <div className="inline-flex items-center justify-center bg-green-100 p-4 rounded-full mb-8">
        <CheckCircle className="w-12 h-12 text-green-600" />
      </div>
      <h1 className="text-4xl font-black text-gray-900 mb-4">Payment Successful!</h1>
      <p className="text-xl text-gray-600 mb-12">
        Thank you for your purchase. Your digital template is ready for download.
      </p>
      
      {product ? (
        <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 mb-12 text-left">
          <div>
            <h3 className="font-bold text-gray-900 text-lg">{product.name}</h3>
            <p className="text-sm text-gray-500">{product.category} Asset (.zip)</p>
          </div>
          <button 
            onClick={() => alert('Download starting...')}
            className="w-full md:w-auto bg-gray-900 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition"
          >
            <Download className="w-5 h-5" /> Download Now
          </button>
        </div>
      ) : (
        <p className="mb-12 text-red-500">Product information not found, but your payment was successful.</p>
      )}

      <Link to="/" className="text-gray-500 hover:text-blue-600 transition font-medium">
        Back to Store
      </Link>
    </div>
  )
}
