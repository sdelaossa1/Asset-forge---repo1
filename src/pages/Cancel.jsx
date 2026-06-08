import React from 'react'
import { Link } from 'react-router-dom'
import { XCircle } from 'lucide-react'

export default function Cancel() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <div className="inline-flex items-center justify-center bg-red-100 p-4 rounded-full mb-8">
        <XCircle className="w-12 h-12 text-red-600" />
      </div>
      <h1 className="text-4xl font-black text-gray-900 mb-4">Payment Cancelled</h1>
      <p className="text-xl text-gray-600 mb-12">
        Your payment was not processed. No charges were made.
      </p>
      <Link to="/" className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600 transition inline-block">
        Return to Store
      </Link>
    </div>
  )
}
