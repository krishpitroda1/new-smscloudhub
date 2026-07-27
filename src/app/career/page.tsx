import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Briefcase, MapPin, Clock, ChevronRight } from 'lucide-react';
import { FadeUp } from '@/components/animations/FadeUp';

export default function CareerPage() {
  const jobs = [
    {
      title: 'Tech Support',
      dept: 'Engineering',
      type: 'Full-time',
      loc: 'Remote',
      link: '#'
    },
    {
      title: 'Carrier Relationship Executive',
      dept: 'Operations',
      type: 'Full-time',
      loc: 'Hybrid',
      link: '#'
    }
  ];

  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden bg-slate-900 border-b border-slate-800">
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-purple-900/20 to-transparent"></div>
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Join Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">Mission</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
            Help us build the future of global enterprise communication. We're looking for passionate individuals to join our growing team.
          </p>
        </FadeUp>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Open Positions</h2>
            <p className="text-gray-400">Discover your next career opportunity</p>
          </FadeUp>

          <div className="space-y-6">
            {jobs.map((job, idx) => (
              <FadeUp key={idx} delay={idx * 0.1}>
                <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-purple-500/50 hover:shadow-[0_8px_30px_rgba(168,85,247,0.1)] transition-all duration-300 group flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-purple-500"/> {job.dept}</div>
                      <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-blue-500"/> {job.loc}</div>
                      <div className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-green-500"/> {job.type}</div>
                    </div>
                  </div>
                  <button className="px-6 py-3 rounded-lg bg-slate-800 group-hover:bg-purple-600 text-white font-medium transition-all duration-300 flex items-center justify-center gap-2 md:w-auto w-full group-hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                    Apply Now
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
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
