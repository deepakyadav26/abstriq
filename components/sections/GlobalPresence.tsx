import { MapPin, Globe2 } from 'lucide-react';

const PRESENCE = [
  {
    region: 'India (HQ)',
    desc: 'Engineering Hub',
    details: 'Gurugram, Haryana — Our main delivery center with 50+ engineers across all practice areas.',
    flag: '🇮🇳',
    color: 'border-orange-500/20 bg-orange-500/15',
    dotColor: 'bg-orange-500',
  },
  {
    region: 'United States',
    desc: 'Americas Market',
    details: 'Serving clients across New York, San Francisco, Austin, Chicago and more with US business hours support.',
    flag: '🇺🇸',
    color: 'border-blue-500/20 bg-blue-500/15',
    dotColor: 'bg-blue-500',
  },
  {
    region: 'European Union',
    desc: 'Europe & UK',
    details: 'GDPR-compliant delivery for clients in Germany, UK, Netherlands, France, and Scandinavia.',
    flag: '🇪🇺',
    color: 'border-indigo-500/20 bg-indigo-500/15',
    dotColor: 'bg-indigo-500',
  },
];

export default function GlobalPresence() {
  return (
    <section className="section-padding relative overflow-hidden" style={{ background: '#08080F' }} aria-labelledby="global-heading">
      <div className="absolute inset-0 bg-dot-grid opacity-40" />

      <div className="section-container relative z-10">
        <div className="text-center mb-12">
          <div className="section-badge mb-4">
            <Globe2 className="w-3.5 h-3.5" />
            Global Presence
          </div>
          <h2 id="global-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100 mb-4">
            Serving Clients Across <span className="gradient-text">3 Continents</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Headquartered in India with dedicated support for US, EU, and Indian markets.
            We operate across time zones so your project never sleeps.
          </p>
        </div>

        {/* World Map Placeholder */}
        <div className="glass-card p-4 sm:p-8 mb-8 overflow-hidden">
          <div className="relative h-56 sm:h-72 rounded-xl overflow-hidden bg-linear-to-br from-blue-500/10 to-indigo-500/10 flex items-center justify-center">
            <div className="absolute inset-0 bg-line-grid opacity-30" />
            <svg viewBox="0 0 800 400" className="w-full h-full opacity-20 absolute inset-0" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="400" cy="200" rx="350" ry="170" stroke="#6366f1" strokeWidth="1" fill="none" strokeDasharray="4,4" />
              <ellipse cx="400" cy="200" rx="200" ry="170" stroke="#6366f1" strokeWidth="1" fill="none" strokeDasharray="4,4" />
              <line x1="50" y1="200" x2="750" y2="200" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,4" />
              <line x1="400" y1="30" x2="400" y2="370" stroke="#6366f1" strokeWidth="1" strokeDasharray="4,4" />
            </svg>

            <div className="relative z-10 w-full h-full">
              {/* India marker */}
              <div className="absolute" style={{ top: '48%', left: '64%' }}>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-orange-500 shadow-lg shadow-orange-500/50" />
                  <span className="text-xs font-bold text-orange-400 bg-white/10 px-2 py-0.5 rounded-full whitespace-nowrap">India HQ</span>
                </div>
              </div>
              {/* US marker */}
              <div className="absolute" style={{ top: '35%', left: '22%' }}>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50" />
                  <span className="text-xs font-bold text-blue-400 bg-white/10 px-2 py-0.5 rounded-full">USA</span>
                </div>
              </div>
              {/* EU marker */}
              <div className="absolute" style={{ top: '30%', left: '49%' }}>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" />
                  <span className="text-xs font-bold text-indigo-400 bg-white/10 px-2 py-0.5 rounded-full">Europe</span>
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <Globe2 className="w-8 h-8 text-indigo-500 mx-auto mb-2" />
                  <p className="text-indigo-400 font-semibold text-sm">Global Delivery Network</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PRESENCE.map((p) => (
            <div key={p.region} className={`glass-card p-5 border-l-4 ${p.color}`}>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{p.flag}</span>
                <div>
                  <div className="font-display font-bold text-slate-100">{p.region}</div>
                  <div className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <div className={`w-1.5 h-1.5 rounded-full ${p.dotColor}`} />
                    {p.desc}
                  </div>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">{p.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
