import { CheckCircle2, Globe, Shield, Clock, Zap, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { FadeUp } from '../animations/FadeUp';

const WhyChooseUs = () => {
  const reasons = [
    { icon: <Globe />, title: '180+ Countries. One Powerful Network', desc: 'Deliver messages seamlessly across borders with direct connectivity.' },
    { icon: <CheckCircle2 />, title: '98.86% Delivery Success (DLR)', desc: 'Maximize performance with real-time tracking and analytics.' },
    { icon: <Shield />, title: 'Global Standards. Fully Secured.', desc: 'We prioritize data privacy with enterprise-grade encryption.' },
    { icon: <Clock />, title: '24/7 Technical Assistance', desc: 'Our expert engineers are available round-the-clock.' },
    { icon: <Zap />, title: 'Burst Up to 10,000 TPS', desc: 'Send high-volume traffic instantly without bottlenecks.' },
    { icon: <LinkIcon />, title: 'Plug & Play for Enterprise', desc: 'Integrate effortlessly with our comprehensive APIs.' }
  ];

  return (
    <>
      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
          <FadeUp className="flex-1">
            <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm font-medium text-blue-400 mb-6">
              Beyond Traditional SMS
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Seamless Reach. <br/> Unmatched Reliability
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl">
              SMSCloud Hub empowers businesses with global A2P messaging coverage across 180+ countries, ensuring every message reaches its destination securely and instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/compliances" className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors text-center hover:shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                🌍 Explore Global Coverage
              </Link>
              <Link href="/contact" className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium border border-slate-700 transition-colors text-center hover:shadow-[0_0_15px_rgba(100,116,139,0.3)]">
                🤝 Partner With Us
              </Link>
            </div>
          </FadeUp>
          <FadeUp delay={0.2} className="flex-1 relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full"></div>
            <div className="relative aspect-square max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 flex items-center justify-center hover:shadow-[0_0_30px_rgba(37,99,235,0.15)] transition-shadow duration-500">
               <Globe className="w-32 h-32 text-blue-500/50" />
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Brands Choose SMSCloud Hub</h2>
            <p className="text-gray-400 text-lg">Your trusted gateway for reliable, secure, and scalable communication—built for telecoms and enterprises.</p>
          </FadeUp>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((reason, idx) => (
              <FadeUp key={idx} delay={idx * 0.1}>
                <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-blue-500/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300">
                    {reason.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{reason.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">{reason.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUs;
