import React, { useEffect } from 'react'
import { HelpCircle } from 'lucide-react'

export default function FAQ() {
  useEffect(() => {
    document.title = "FAQ | AssetForge — Common Questions About Our Templates";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = "description";
      document.getElementsByTagName('head')[0].appendChild(meta);
    }
    meta.setAttribute("content", "Find answers to frequently asked questions about AssetForge templates, including Notion setup, refunds, and customization.");
  }, []);

  const faqs = [
    {
      q: "Do I need a Notion account to use the Freelancer OS?",
      a: "Yes! Notion is free to use (notion.so). You'll duplicate the template into your workspace and customize from there."
    },
    {
      q: "Is this a subscription?",
      a: "Nope. Pay once, download, and it's yours forever. No recurring fees, no hidden charges."
    },
    {
      q: "Can I customize the template?",
      a: "Absolutely. Every template is fully editable — change colors, add pages, remove sections. It's your workspace now."
    },
    {
      q: "What if I need help setting it up?",
      a: "Every template comes with a quick-start guide. And if you get stuck, email us — we respond within 24 hours."
    },
    {
      q: "Do you offer refunds?",
      a: "Yes! If the template isn't right for you, email us within 14 days for a full refund. No questions asked."
    },
    {
      q: "Will this work on mobile?",
      a: "Yes. All our Notion templates are optimized for the Notion mobile app. Your dashboard goes where you go."
    }
  ]

  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center bg-blue-50 p-4 rounded-3xl mb-6">
          <HelpCircle className="w-10 h-10 text-blue-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Questions? We've got answers.</h1>
        <p className="text-gray-500 text-lg">Everything you need to know about AssetForge templates.</p>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{faq.q}</h3>
            <p className="text-gray-600 leading-relaxed text-lg">{faq.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-gray-900 rounded-[2.5rem] p-12 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
        <p className="text-gray-400 mb-8 font-medium">We're here to help. Reach out to our support team.</p>
        <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-500 transition text-lg">
          Contact Support
        </button>
      </div>
    </div>
  )
}
