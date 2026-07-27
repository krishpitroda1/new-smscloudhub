import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Bot, Globe2, BarChart3, Clock, Zap, Shield } from 'lucide-react';
import { FadeUp } from '@/components/animations/FadeUp';

export default function AboutPage() {
  const elevateFeatures = [
    { icon: <Bot />, title: 'AI Messaging', desc: 'Smart conversations powered by our advanced AI engine for better customer engagement.' },
    { icon: <Globe2 />, title: 'Global Reach', desc: 'Deliver messages instantly to any corner of the world with our robust network.' },
    { icon: <BarChart3 />, title: 'Analytics Suite', desc: 'Comprehensive insights and metrics to track your campaign performance.' },
    { icon: <Clock />, title: '24/7 Support', desc: 'Our expert team is always available to help you succeed.' },
    { icon: <Zap />, title: 'Quantum Speed', desc: 'Industry-leading delivery times ensuring your messages arrive when they matter most.' },
    { icon: <Shield />, title: 'Fort Knox Security', desc: 'Enterprise-grade encryption and compliance for your peace of mind.' }
  ];

  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-900/10 blur-3xl pointer-events-none"></div>
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            SMSCloud Hub
          </h1>
          <h2 className="text-2xl md:text-3xl text-blue-400 font-semibold mb-6">Beyond Messaging</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Where innovation meets communication excellence. We're transforming how businesses connect with their audience in the digital age.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/services" className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors">
              Our Services
            </Link>
            <Link href="/contact" className="px-6 py-3 rounded-lg border border-slate-700 hover:bg-slate-800 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] text-white font-medium transition-all">
              Contact Us
            </Link>
          </div>
        </FadeUp>
      </section>

      {/* Elevate Your Communications */}
      <section className="py-20 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">Elevate Your Communications</h2>
          </FadeUp>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {elevateFeatures.map((feat, idx) => (
              <FadeUp key={idx} delay={idx * 0.1}>
                <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-blue-500/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300">
                    {feat.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">{feat.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Trusted by Industry Leaders</h2>
            <p className="text-gray-400">See why top companies choose SMSCloud Hub for their messaging needs.</p>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-8">
            {['Mhamad Ajouz', 'Wahju Alianto Tedjo S', 'Manny Letran'].map((name, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-slate-800"></div>
                    <div>
                      <h4 className="text-white font-bold">{name}</h4>
                      <p className="text-blue-400 text-sm">Industry Leader</p>
                    </div>
                  </div>
                  <p className="text-gray-400 italic">"SMSCloud Hub has completely revolutionized how we engage with our audience globally."</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="py-20 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Vision</h2>
            <p className="text-gray-400">Redefining Digital Communication</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {['Connect', 'Transform', 'Innovate', 'Empower'].map((val, i) => (
              <div key={i} className="p-6 bg-slate-950 rounded-xl border border-slate-800">
                <h3 className="text-xl font-bold text-blue-400 mb-2">{val}</h3>
                <p className="text-gray-400 text-sm">Building a future where communication flows effortlessly across borders.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 bg-slate-950 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">🚀 Our Journey</h2>
            <p className="text-gray-400">From bold beginnings to global recognition — here’s how SMSCloud Hub is transforming communication.</p>
          </div>
          <div className="space-y-12">
            {[
              { year: '2022', title: 'Pioneering a New Era in A2P SMS' },
              { year: 'Early 2023', title: 'Rapid Customer Growth and Industry Presence' },
              { year: '2024', title: 'Global Awards and New Horizons' },
              { year: '2025', title: 'International Expansion & Product Evolution' }
            ].map((milestone, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-6 items-start">
                <div className="md:w-1/4 pt-1">
                  <span className="text-blue-500 font-bold text-xl">{milestone.year}</span>
                </div>
                <div className="md:w-3/4 p-6 bg-slate-900 rounded-xl border border-slate-800 relative">
                  <div className="hidden md:block absolute w-4 h-4 bg-blue-500 rounded-full -left-2 top-8 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                  <h3 className="text-xl font-bold text-white mb-2">{milestone.title}</h3>
                  <p className="text-gray-400">Strategic initiatives, industry awards, and expanding our global footprint to serve enterprises better.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
