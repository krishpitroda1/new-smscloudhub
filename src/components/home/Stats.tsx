import { FadeUp } from '../animations/FadeUp';

const Stats = () => {
  const stats = [
    { value: '99', suffix: '%', label: 'DLR Accuracy Rate' },
    { value: '500', suffix: '+', label: 'Telcos, Carriers & Enterprises' },
    { value: '92.12', suffix: '%+', label: 'Overall satisfaction' },
    { value: '185', suffix: '+', label: 'Countries Covered' },
  ];

  return (
    <section className="py-12 border-y border-slate-800 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <FadeUp key={idx} delay={idx * 0.1} duration={0.5}>
              <div className="flex flex-col items-center group cursor-default">
                <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}<span className="text-2xl md:text-3xl text-indigo-400">{stat.suffix}</span>
              </div>
                <div className="text-sm md:text-base text-gray-400 font-medium uppercase tracking-wider group-hover:text-blue-400 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
