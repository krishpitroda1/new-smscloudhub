'use client';
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Search, Globe2, AlertCircle, Building2, ShieldCheck, HelpCircle, CheckCircle2 } from 'lucide-react';
import { FadeUp } from '@/components/animations/FadeUp';

export default function CompliancesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const compliances = [
    {
      country: 'India',
      mcc: '404, 405',
      features: ['DLT Registration Required', 'Transactional & Promotional routes separated', 'Sender ID: 6 alphabets for transactional'],
      status: 'Strictly Regulated'
    },
    {
      country: 'United States',
      mcc: '310, 311, 312, 313, 314, 316',
      features: ['10DLC Registration Required', 'Toll-Free Verification Required', 'Opt-in/Opt-out mandatory'],
      status: 'Regulated'
    },
    {
      country: 'United Kingdom',
      mcc: '234, 235',
      features: ['Alphanumeric Sender IDs supported', 'Opt-out mechanism mandatory', 'Marketing hours restricted'],
      status: 'Standard'
    },
    {
      country: 'Australia',
      mcc: '505',
      features: ['Sender ID pre-registration required for specific routes', 'Strict anti-spam regulations (ACMA)'],
      status: 'Regulated'
    }
  ];

  const filtered = compliances.filter(c => 
    c.country.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.mcc.includes(searchTerm)
  );

  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden bg-slate-900 border-b border-slate-800">
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-blue-900/20 to-transparent"></div>
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Global Messaging <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Compliances</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            Navigate the complex world of A2P messaging regulations with ease. Stay compliant across 180+ countries.
          </p>
          
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-500" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 bg-slate-950 border border-slate-700 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Search by country or MCC..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </FadeUp>
      </section>

      {/* Compliances List */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6">
            {filtered.map((item, idx) => (
              <FadeUp key={idx}>
                <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between hover:border-slate-700 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-white">{item.country}</h2>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.status === 'Strictly Regulated' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : item.status === 'Regulated' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'}`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400 font-mono bg-slate-950 inline-block px-3 py-1 rounded border border-slate-800 mb-4">
                      MCC: {item.mcc}
                    </div>
                    <ul className="space-y-2">
                      {item.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-300">
                          <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeUp>
            ))}
            
            {filtered.length === 0 && (
              <div className="text-center py-12 bg-slate-900 rounded-2xl border border-slate-800 border-dashed">
                <Globe2 className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-white mb-2">No results found</h3>
                <p className="text-gray-400">Try adjusting your search criteria.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* General Guidelines */}
      <section className="py-24 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Universal Compliance Standards</h2>
            <p className="text-gray-400">Basic requirements for global A2P messaging.</p>
          </FadeUp>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Building2 className="w-6 h-6" />,
                title: 'Sender ID Registration',
                desc: 'Many countries require pre-registration of Sender IDs to prevent spoofing and fraud.'
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: 'Opt-in/Opt-out',
                desc: 'Strict adherence to user consent. Clear opt-out mechanisms must be provided.'
              },
              {
                icon: <AlertCircle className="w-6 h-6" />,
                title: 'Content Restrictions',
                desc: 'Prohibitions on adult, gambling, political, or misleading content depending on the region.'
              },
              {
                icon: <HelpCircle className="w-6 h-6" />,
                title: 'Time Restrictions',
                desc: 'Marketing messages may be restricted to daytime hours in the destination timezone.'
              }
            ].map((item, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-blue-500/50 hover:shadow-[0_8px_30px_rgba(37,99,235,0.12)] hover:-translate-y-2 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
