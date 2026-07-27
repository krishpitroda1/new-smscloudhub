import { Zap, Globe2, ShieldCheck } from 'lucide-react';
import { FadeUp } from '../animations/FadeUp';

const UnifiedMessaging = () => {
  return (
    <section className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Unified Messaging. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Limitless Growth.</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Accelerate your global communication with high-performance A2P routes, built for scale, security, and success.
          </p>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-8">
          <FadeUp delay={0.1}>
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 group">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 text-blue-500 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">1M+ Messages Delivered Daily</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Handle high-volume traffic with ease and ensure every message reaches its destination instantly.</p>
            </div>
          </FadeUp>
          
          <FadeUp delay={0.2}>
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2 group">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 text-purple-500 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all">
                <Globe2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">185+ Countries Covered</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Expand your reach globally with direct connections to hundreds of telecom operators worldwide.</p>
            </div>
          </FadeUp>
          
          <FadeUp delay={0.3}>
            <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-green-500/10 transition-all duration-300 hover:-translate-y-2 group">
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center mb-6 text-green-500 group-hover:scale-110 group-hover:bg-green-500/20 transition-all">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">99.98% Service Uptime</h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Rely on our enterprise-grade infrastructure with full redundancy for uninterrupted service.</p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

export default UnifiedMessaging;
