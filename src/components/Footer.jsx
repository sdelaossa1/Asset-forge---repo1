import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-6 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-white text-lg font-bold mb-4">AssetForge</h3>
          <p className="text-sm leading-relaxed">
            Premium, professionally-designed digital templates to help you save time and grow your business.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white transition">Templates</a></li>
            <li><a href="/about" className="hover:text-white transition">About Us</a></li>
            <li><a href="/faq" className="hover:text-white transition">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <p className="text-sm">support@assetforge.com</p>
          <p className="text-xs mt-4">© 2024 AssetForge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
