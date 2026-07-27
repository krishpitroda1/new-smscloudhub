import { Building2, TowerControl, RadioTower, Cpu } from 'lucide-react';
import { FadeUp } from '../animations/FadeUp';

const ServicesPreview = () => {
  const services = [
    {
      title: 'Enterprise',
      icon: <Building2 className="w-6 h-6" />,
      color: 'blue',
      items: ['WhatsApp for Business', 'A2P SMS', 'Voice (IVR / VoIP)', 'CPaaS Platform']
    },
    {
      title: 'Operator',
      icon: <TowerControl className="w-6 h-6" />,
      color: 'purple',
      items: ['A2P SMS Interconnect', 'Managed Services', 'SMSC Firewall', 'Carrier Grade Platform']
    },
    {
      title: 'Carrier',
      icon: <RadioTower className="w-6 h-6" />,
      color: 'green',
      items: ['A2P SMS (Global)', 'Virtual Numbers (VN)', 'Direct Inward Dialing']
    },
    {
      title: 'Technology',
      icon: <Cpu className="w-6 h-6" />,
      color: 'indigo',
      items: ['Messaging Platform', 'CloudSkool++', 'Cloud Contact Center']
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'purple': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'green': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'indigo': return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  return (
    <section className="py-24 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-gray-400 text-lg">Specialized solutions serving the complete telecom ecosystem</p>
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, idx) => (
            <FadeUp key={idx} delay={idx * 0.1}>
              <div className="h-full flex flex-col bg-slate-950 rounded-2xl p-6 border border-slate-800 hover:border-slate-600 transition-all hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] group">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border transition-transform duration-300 group-hover:scale-110 ${getColorClasses(svc.color)}`}>
                  {svc.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{svc.title}</h3>
                <ul className="space-y-3 flex-grow">
                  {svc.items.map((item, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mr-3 group-hover:bg-blue-500 transition-colors"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
