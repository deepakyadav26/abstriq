import Link from 'next/link';
import { Heart, TrendingUp, ShoppingBag, Factory, GraduationCap, Truck, Building, Layers, ArrowRight } from 'lucide-react';

const INDUSTRIES = [
  { icon: Heart,        name: 'Healthcare',            desc: 'HIPAA-compliant digital health solutions',       slug: '#healthcare',    iconColor: 'text-red-400',     iconBg: 'bg-red-500/15'    },
  { icon: TrendingUp,   name: 'Fintech',               desc: 'Secure financial platforms & banking apps',      slug: '#fintech',       iconColor: 'text-emerald-400', iconBg: 'bg-emerald-500/15'},
  { icon: ShoppingBag,  name: 'E-commerce & Retail',   desc: 'Omnichannel commerce experiences',              slug: '#ecommerce',     iconColor: 'text-pink-400',    iconBg: 'bg-pink-500/15'   },
  { icon: Factory,      name: 'Manufacturing',          desc: 'Industry 4.0 & smart factory solutions',        slug: '#manufacturing', iconColor: 'text-slate-400',   iconBg: 'bg-slate-500/15'  },
  { icon: GraduationCap,name: 'Education & EdTech',    desc: 'Learning platforms & virtual classrooms',       slug: '#education',     iconColor: 'text-yellow-400',  iconBg: 'bg-yellow-500/15' },
  { icon: Truck,        name: 'Logistics & Supply Chain',desc: 'Track, optimize & automate movement',          slug: '#logistics',     iconColor: 'text-blue-400',    iconBg: 'bg-blue-500/15'   },
  { icon: Building,     name: 'Real Estate & PropTech', desc: 'Property portals & smart building tech',       slug: '#realestate',    iconColor: 'text-indigo-400',  iconBg: 'bg-indigo-500/15' },
  { icon: Layers,       name: 'SaaS & Startups',        desc: 'MVP to scale — your launch partner',           slug: '#saas',          iconColor: 'text-purple-400',  iconBg: 'bg-purple-500/15' },
];

export default function IndustriesSection() {
  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: '#0C0C1A' }}
      aria-labelledby="industries-heading"
    >
      <div className="absolute inset-0 bg-dot-grid opacity-40" />

      <div className="section-container relative z-10">
        <div className="text-center mb-12">
          <div className="section-badge mb-4">Industries We Serve</div>
          <h2 id="industries-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100 mb-4">
            Deep Expertise Across <span className="gradient-text">8 Verticals</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Domain-specific solutions built by engineers who understand your industry&apos;s
            unique challenges, regulations, and opportunities.
          </p>
        </div>
      </div>

      <div className="overflow-hidden w-full relative z-10 mb-8 py-4">
        <div className="marquee-track gap-4">
          {[...INDUSTRIES, ...INDUSTRIES].map((industry, i) => (
            <Link
              key={`${industry.name}-${i}`}
              href={`/industries${industry.slug}`}
              className="glass-card p-4 sm:p-5 flex flex-col items-center text-center card-hover group block shrink-0 w-44 sm:w-52 mx-1.5 sm:mx-2"
            >
              <div className={`w-12 h-12 rounded-xl ${industry.iconBg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <industry.icon className={`w-5 h-5 ${industry.iconColor}`} />
              </div>
              <h3 className="font-display font-bold text-slate-200 text-sm mb-1 group-hover:text-orange-400 transition-colors">{industry.name}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{industry.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="section-container relative z-10">
        <div className="text-center">
          <Link href="/industries" className="cta-secondary inline-flex">
            Explore All Industries <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
