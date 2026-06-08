import React, { useEffect } from 'react'
import { Award, Zap } from 'lucide-react'

export default function About() {
  useEffect(() => {
    document.title = "About Us | AssetForge — Premium Templates for Freelancers";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = "description";
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
    meta.setAttribute("content", "Learn more about AssetForge. We build professional digital templates that help freelancers, solopreneurs, and small business owners save time.");
  }, []);

  return (
    <div className="flex flex-col gap-24 pb-20">
      <section className="relative bg-white pt-20 pb-32 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-8 tracking-tight leading-tight">
            Built by freelancers, <br />
            <span className="text-blue-600">for freelancers.</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-12">
            AssetForge was born from frustration. We were freelancers drowning in tools — a CRM here, a project tracker there, three different notebooks, and a spreadsheet that made no sense. We knew there had to be a better way.
          </p>
        </div>
      </section>

      <section className="px-6 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl font-black text-gray-900 mb-6 text-balance">Our mission: Simple & Powerful</h2>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Every template we sell is something we actually use ourselves. We design, test, and refine until it's as simple as it is powerful. 
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our goal is to give independent professionals the organizational backbone they deserve, without the enterprise price tag. Small team. Big passion. Templates that work.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8">
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 flex gap-6">
            <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-white">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Premium Quality</h3>
              <p className="text-gray-500">Meticulously crafted by pros to ensure the highest industry standards.</p>
            </div>
          </div>
          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 flex gap-6">
            <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-white">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Instant Access</h3>
              <p className="text-gray-500">Buy once and download your assets immediately to start working right away.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
