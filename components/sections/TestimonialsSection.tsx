import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';

const SERVICE_LABELS: Record<string, string> = {
  'ecommerce-development': 'E-commerce',
  'agentic-ai-solutions': 'Agentic AI',
  'industrial-automation': 'Industrial Automation',
  'app-development': 'App Development',
  'web-development': 'Web Development',
  'crm-erp-development': 'CRM / ERP',
};

function TestimonialCard({ t }: { t: typeof testimonials[number] }) {
  return (
    <div className="glass-card px-4 py-3 sm:px-5 sm:py-4 shrink-0 w-64 sm:w-72 mx-1.5 sm:mx-2 flex flex-col gap-3 relative">
      <Quote className="absolute top-3 right-3 w-6 h-6 text-orange-500/20" />
      <div className="flex gap-0.5">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 star-filled" />
        ))}
      </div>
      <blockquote className="text-xs text-slate-400 leading-relaxed line-clamp-3">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <div className="flex items-center gap-2 mt-auto pt-1 border-t border-white/[0.06]">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
          {t.name[0]}
        </div>
        <div className="min-w-0">
          <div className="font-display font-bold text-slate-200 text-xs truncate">{t.name}</div>
          <div className="text-[10px] text-slate-500 truncate">{t.title}, {t.company}</div>
        </div>
        <span className="ml-auto text-[10px] text-orange-400 font-medium whitespace-nowrap">{SERVICE_LABELS[t.service] ?? t.service}</span>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const row1 = testimonials.slice(0, 4);
  const row2 = testimonials.slice(4);

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: '#08080F' }}
      aria-labelledby="testimonials-heading"
    >
      <div className="absolute inset-0 bg-line-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] gradient-orb gradient-orb-purple opacity-10" />

      <div className="section-container relative z-10">
        <div className="text-center mb-12">
          <div className="section-badge mb-4">Client Stories</div>
          <h2 id="testimonials-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100 mb-4">
            What Our Clients <span className="gradient-text">Say About Us</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Real results, real partnerships. Here&apos;s what clients from the US, EU, and India have to say.
          </p>
        </div>
      </div>

      {/* Row 1 — slides left */}
      <div className="overflow-hidden w-full relative z-10 mb-3">
        <div className="marquee-track" style={{ animationDuration: '35s' }}>
          {[...row1, ...row1].map((t, i) => (
            <TestimonialCard key={`r1-${t.id}-${i}`} t={t} />
          ))}
        </div>
      </div>

      {/* Row 2 — slides right */}
      <div className="overflow-hidden w-full relative z-10">
        <div className="marquee-track-reverse" style={{ animationDuration: '35s' }}>
          {[...row2, ...row2].map((t, i) => (
            <TestimonialCard key={`r2-${t.id}-${i}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
