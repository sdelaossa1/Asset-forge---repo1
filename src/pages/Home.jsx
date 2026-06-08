import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { Sparkles, ArrowRight, MessageSquare } from 'lucide-react'

export default function Home() {
  useEffect(() => {
    document.title = "AssetForge | Premium Notion Templates & Digital Products";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = "description";
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
    meta.setAttribute("content", "Premium templates designed for freelancers and independent professionals. Save hours, look pro.");
  }, []);

  const featuredProducts = products.slice(0, 3);
  
  const testimonials = [
    {
      name: "Sarah K.",
      role: "Freelance Graphic Designer",
      content: "I was using Trello, FreshBooks, and a random Google Sheet to track clients. The Freelancer OS replaced all three. My entire business lives in one place now."
    },
    {
      name: "Marcus J.",
      role: "Freelance Developer",
      content: "I've bought a lot of Notion templates, and this is the only one that actually stuck. The design is beautiful and it's structured exactly how my brain works."
    },
    {
      name: "Priya R.",
      role: "Freelance Writer & Strategist",
      content: "The invoice tracker alone is worth the price. I went from 'wait, did I bill that client?' to knowing exactly where every dollar stands."
    }
  ];

  return (
    <div className="flex flex-col gap-24 pb-20">
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-8">
            <Sparkles className="w-4 h-4" />
            <span>High-quality digital assets for independent pros</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-8 tracking-tight leading-[1.1]">
            Stop surviving. <br />
            <span className="text-blue-600">Start thriving.</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
            Premium Notion templates, business layouts, and digital kits designed to save you hundreds of hours and level up your professional presence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/templates" className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-600 transition shadow-xl shadow-gray-200 w-full sm:w-auto">
              Explore Templates
            </Link>
            <Link to="/about" className="bg-white text-gray-600 px-8 py-4 rounded-2xl font-bold text-lg border border-gray-200 hover:border-blue-600 hover:text-blue-600 transition w-full sm:w-auto">
              Our Story
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-gray-900">500+</span>
              <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">Copies Sold</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-gray-900">4.8/5</span>
              <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">User Rating</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-gray-900">5hrs+</span>
              <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">Saved / Week</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-gray-900">30+</span>
              <span className="text-sm text-gray-500 font-medium uppercase tracking-wider">Countries</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">Best-selling Assets</h2>
            <p className="text-gray-500 text-lg">Curated selection of templates used by top freelancers.</p>
          </div>
          <Link to="/templates" className="text-blue-600 font-bold flex items-center gap-2 hover:underline group">
            View all library <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-24 px-6 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">What freelancers are saying</h2>
            <p className="text-gray-500 text-lg">Real feedback from independent pros building their dreams.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative">
                <MessageSquare className="w-8 h-8 text-blue-100 absolute top-8 right-8" />
                <p className="text-gray-600 italic mb-8 relative z-10">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{t.name}</div>
                    <div className="text-sm text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 max-w-5xl mx-auto w-full mb-20">
        <div className="bg-blue-600 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-200">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
          <h2 className="text-3xl md:text-5xl font-black mb-6 relative z-10">Get organized. Stay inspired.</h2>
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto relative z-10">
            Join 2,000+ freelancers who get our weekly productivity tips, template updates, and exclusive discounts.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto relative z-10" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="your@email.com" 
              className="bg-white/10 border border-white/20 text-white placeholder:text-blue-200 px-6 py-4 rounded-2xl flex-grow focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition shadow-lg">
              Subscribe →
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
