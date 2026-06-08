import React, { useEffect } from 'react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Products() {
  useEffect(() => {
    document.title = "Template Library | AssetForge — Premium Notion & Business Templates";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = "description";
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
    meta.setAttribute("content", "Browse our full collection of professional digital assets, including Notion workspaces, resume templates, and social media kits.");
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">Template Library</h1>
        <p className="text-gray-500 text-lg">Browse our full collection of professional digital assets.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
