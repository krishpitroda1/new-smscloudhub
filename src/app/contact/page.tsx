'use client';
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { FadeUp } from '@/components/animations/FadeUp';

export default function ContactPage() {
  const [agreed, setAgreed] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden bg-slate-900 border-b border-slate-800">
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-indigo-900/20 to-transparent"></div>
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-500">Touch</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            Have questions about our enterprise messaging solutions? Our team of experts is ready to help you scale your communications globally.
          </p>
        </FadeUp>
      </section>

      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Information */}
            <FadeUp>
              <div className="space-y-12">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-6">Let's talk about your messaging needs</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    Whether you're looking for high-volume A2P routes, exploring DLT compliance, or need a custom enterprise solution, we're here to assist.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">Email Us</h3>
                      <p className="text-gray-400 mb-2">Our team usually responds within 24 hours.</p>
                      <a href="mailto:sales@smscloudhub.com" className="text-blue-400 hover:text-blue-300 font-medium">sales@smscloudhub.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">Call Us</h3>
                      <p className="text-gray-400 mb-2">Available Mon-Fri, 9am - 6pm EST</p>
                      <a href="tel:+1234567890" className="text-blue-400 hover:text-blue-300 font-medium">+1 (234) 567-890</a>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* Contact Form */}
            <FadeUp delay={0.2}>
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 lg:p-10 hover:shadow-[0_0_40px_rgba(79,70,229,0.1)] transition-shadow duration-500 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-3xl pointer-events-none"></div>
                
                <h2 className="text-2xl font-bold text-white mb-2">Fill in the form</h2>
                <p className="text-gray-400 mb-8">Enter your details and we'll get back to you shortly.</p>
                
                <form className="space-y-5 relative z-10" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                    <input type="text" id="name" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" placeholder="John Doe" required />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                      <input type="email" id="email" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" placeholder="john@company.com" required />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                      <input type="tel" id="phone" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" placeholder="+1 (555) 000-0000" />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="details" className="block text-sm font-medium text-gray-300 mb-2">Project Details</label>
                    <textarea id="details" rows={4} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" placeholder="Tell us about your requirements..." required></textarea>
                  </div>
                  
                  <div className="flex items-start gap-3 py-2">
                    <div className="flex items-center h-5 mt-0.5">
                      <input
                        id="terms"
                        type="checkbox"
                        className="w-4 h-4 rounded border-gray-600 bg-slate-800 text-blue-600 focus:ring-blue-500 focus:ring-offset-slate-900"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                      />
                    </div>
                    <label htmlFor="terms" className="text-sm text-gray-400">
                      I agree to all the Terms & Conditions & Privacy Policy
                    </label>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={!agreed}
                    className={`w-full flex justify-center items-center gap-2 py-4 rounded-xl font-bold transition-all duration-300 ${
                      agreed 
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:-translate-y-1' 
                        : 'bg-slate-800 text-gray-500 cursor-not-allowed opacity-70'
                    }`}
                  >
                    Submit Request {agreed && <Send className="w-4 h-4" />}
                  </button>
                </form>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
