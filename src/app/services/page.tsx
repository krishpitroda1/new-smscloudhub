import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServicesPreview from '@/components/home/ServicesPreview';
import Cta from '@/components/home/Cta';
import { Lock, Globe, Zap, Settings, BarChart, Server } from 'lucide-react';
import { FadeUp } from '@/components/animations/FadeUp';

export default function ServicesPage() {
  const whyChoose = [
    { icon: <Lock />, title: 'Enterprise-Grade Security', desc: 'End-to-end encryption and compliance with global data protection regulations.' },
    { icon: <Globe />, title: 'Global Reach', desc: 'Connect with customers worldwide through our direct carrier partnerships.' },
    { icon: <Zap />, title: 'Unmatched Reliability', desc: 'High-performance infrastructure ensuring 99.99% uptime for your critical messages.' },
    { icon: <Settings />, title: 'Customizable Solutions', desc: 'Tailor our services to match your specific business requirements and workflows.' },
    { icon: <BarChart />, title: 'Detailed Analytics', desc: 'Gain valuable insights with our comprehensive reporting and analytics dashboard.' },
    { icon: <Server />, title: 'Scalable Architecture', desc: 'Our platform grows with your business, handling traffic spikes effortlessly.' }
  ];

  const faqs = [
    { q: 'How quickly can we integrate your APIs?', a: 'Our RESTful APIs are designed for rapid integration. Most teams can get up and running within 1-2 weeks with our comprehensive documentation and dedicated support.' },
    { q: 'What makes your CPaaS solution different?', a: 'We offer unparalleled flexibility, AI-powered route optimization, real-time analytics, and a true global reach with direct connections to over 500 carrier networks.' },
    { q: 'Do you offer custom solutions for specific industries?', a: 'Yes, we provide tailored messaging solutions for various sectors including healthcare (HIPAA compliant), finance, e-commerce, and logistics.' },
    { q: 'What kind of support can we expect?', a: 'We provide 24/7 technical support, a dedicated account manager for enterprise clients, and SLA-backed guarantees to ensure your success.' }
  ];

  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden bg-slate-900 border-b border-slate-800">
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-blue-900/20 to-transparent"></div>
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Communication</span> Solutions
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
            Unlock the full potential of your business with our suite of advanced messaging and communication services.
          </p>
          <div className="flex justify-center gap-12 text-center border-t border-slate-800 pt-10 mt-10">
            <div>
              <div className="text-3xl font-bold text-white mb-1">1M+</div>
              <div className="text-sm text-gray-500 uppercase">Messages Daily</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">185+</div>
              <div className="text-sm text-gray-500 uppercase">Countries</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">99.98%</div>
              <div className="text-sm text-gray-500 uppercase">Uptime</div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* Reused Services Grid */}
      <ServicesPreview />

      {/* Why Choose Our Services */}
      <section className="py-24 bg-slate-950 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose Our Services</h2>
            <p className="text-gray-400">Delivering excellence through technology and expertise.</p>
          </FadeUp>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChoose.map((feat, idx) => (
              <FadeUp key={idx} delay={idx * 0.1}>
                <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-blue-500/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all duration-300">
                    {feat.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">{feat.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-slate-900 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
          </FadeUp>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <FadeUp key={idx} delay={idx * 0.1}>
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors">
                  <h3 className="text-lg font-bold text-white mb-3">{faq.q}</h3>
                  <p className="text-gray-400">{faq.a}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <Cta />
      <Footer />
    </main>
  );
}
