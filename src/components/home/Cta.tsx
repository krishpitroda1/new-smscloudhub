import Link from 'next/link';
import { FadeUp } from '../animations/FadeUp';

const Cta = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-950 border-y border-slate-800">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-indigo-900/20 pointer-events-none"></div>
      <FadeUp className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Ready to Transform Your Messaging Experience?
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Join thousands of businesses that have revolutionized their customer engagement with our cutting-edge platform.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <div className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
            <span className="w-2 h-2 rounded-full bg-green-400"></span> 99.9% Uptime Guarantee
          </div>
          <div className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
            <span className="w-2 h-2 rounded-full bg-green-400"></span> 5x Average ROI
          </div>
          <div className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
            <span className="w-2 h-2 rounded-full bg-green-400"></span> 24/7 Expert Support
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/about" className="px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-colors flex items-center justify-center gap-2 border border-slate-700 hover:shadow-[0_0_15px_rgba(100,116,139,0.3)]">
            🔐 About us
          </Link>
          <Link href="/contact" className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
            📱 Contact Us
          </Link>
        </div>
      </FadeUp>
    </section>
  );
};

export default Cta;
