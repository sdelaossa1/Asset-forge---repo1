import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { Check, ArrowLeft, ShoppingCart, Loader2, ShieldCheck, Download } from 'lucide-react'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find(p => p.id === id)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | AssetForge`;
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = "description";
        document.getElementsByTagName('head')[0].appendChild(meta);
      }
      meta.setAttribute("content", product.description);

      // Structured Data
      const schema = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": product.name,
        "description": product.description,
        "image": `https://assetforge.co${product.preview}`,
        "brand": {
          "@type": "Brand",
          "name": "AssetForge"
        },
        "offers": {
          "@type": "Offer",
          "price": product.price.toFixed(2),
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "priceValidUntil": "2025-12-31"
        }
      };

      if (product.id === 'freelancer-notion-dashboard') {
        schema.aggregateRating = {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "120"
        };
      }

      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      script.id = 'product-schema';
      document.head.appendChild(script);

      return () => {
        const oldScript = document.getElementById('product-schema');
        if (oldScript) oldScript.remove();
      };
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/" className="text-blue-600 hover:underline">Back to templates</Link>
      </div>
    )
  }

  const handleCheckout = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:3001/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId: product.id }),
      })
      const data = await response.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert('Checkout failed. Please try again.')
      }
    } catch (err) {
      console.error(err)
      alert('Error connecting to server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link to="/templates" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-10 transition font-medium">
        <ArrowLeft className="w-4 h-4" /> Back to templates
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Image Preview */}
        <div className="space-y-6">
          <div className="bg-gray-100 rounded-[2rem] overflow-hidden border border-gray-100 shadow-inner aspect-[4/3]">
            <img src={product.preview} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex flex-col items-center text-center">
              <ShieldCheck className="text-blue-600 mb-2" />
              <span className="text-sm font-bold text-blue-900 uppercase tracking-tighter">Secure Payment</span>
            </div>
            <div className="bg-green-50 p-6 rounded-2xl border border-green-100 flex flex-col items-center text-center">
              <Download className="text-green-600 mb-2" />
              <span className="text-sm font-bold text-green-900 uppercase tracking-tighter">Instant Delivery</span>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4">{product.category}</div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight tracking-tight">{product.name}</h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">{product.fullDescription}</p>
          
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 mb-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-sm text-gray-500 font-bold uppercase tracking-wider">One-time payment</span>
                <div className="text-5xl font-black text-gray-900 mt-1">${product.price}</div>
              </div>
              <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold">
                Lifetime Access
              </div>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={loading}
              className="w-full bg-blue-600 text-white px-8 py-5 rounded-2xl font-black text-xl hover:bg-blue-700 disabled:bg-blue-400 transition flex items-center justify-center gap-3 shadow-xl shadow-blue-200"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <ShoppingCart className="w-6 h-6" />}
              {loading ? 'Processing...' : 'Get Instant Access'}
            </button>
            <p className="text-center text-gray-400 text-xs mt-4">Safe checkout via Stripe. No recurring fees.</p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Check className="text-green-500 w-6 h-6" /> What's included:
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-600 font-medium">
                  <div className="mt-1 bg-green-100 p-0.5 rounded-full">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
