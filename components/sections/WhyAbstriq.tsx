'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe2, Layers, Shield, Zap, CheckCircle } from 'lucide-react';

const USPS = [
  {
    icon: Globe2,
    title: 'India-Based, Globally Minded',
    description: 'Get Silicon Valley-quality engineering at India-competitive rates. Our team delivers world-class solutions with deep cultural fluency for US, EU, and Indian markets.',
    points: ['Cost-effective without compromise', 'Deep US/EU market understanding', 'IST/EST/CET overlap hours'],
    iconColor: 'text-blue-400',
    iconBg:    'bg-blue-500/15',
    dotColor:  'bg-blue-400',
  },
  {
    icon: Layers,
    title: 'Full-Spectrum Tech Partner',
    description: 'Web, mobile, AI, automation, e-commerce, and ERP — all under one roof. No vendor juggling, no integration headaches, single point of accountability.',
    points: ['6 technology practice areas', 'End-to-end ownership', 'Cross-domain expertise'],
    iconColor: 'text-purple-400',
    iconBg:    'bg-purple-500/15',
    dotColor:  'bg-purple-400',
  },
  {
    icon: Shield,
    title: 'US & EU Compliance Ready',
    description: 'Built-in awareness of GDPR, HIPAA, SOC 2, PCI-DSS, and CCPA. We ship compliant software by default — not as an afterthought.',
    points: ['GDPR-aware data practices', 'HIPAA-compatible architecture', 'Security-first development'],
    iconColor: 'text-emerald-400',
    iconBg:    'bg-emerald-500/15',
    dotColor:  'bg-emerald-400',
  },
  {
    icon: Zap,
    title: 'Agile & Transparent',
    description: 'Sprint-based delivery with real-time dashboards, weekly demos, and direct engineer access. You know exactly what\'s happening, every step of the way.',
    points: ['2-week sprint cadence', 'Real-time project dashboards', 'Direct Slack/Teams access'],
    iconColor: 'text-orange-400',
    iconBg:    'bg-orange-500/15',
    dotColor:  'bg-orange-400',
  },
];

export default function WhyAbstriq() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{ background: '#08080F' }}
      aria-labelledby="why-heading"
    >
      <div className="absolute inset-0 bg-dot-grid opacity-40" />
      <div className="absolute top-1/2 right-0 w-72 h-72 gradient-orb gradient-orb-purple opacity-20" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left: Heading */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65 }}
          >
            <div className="section-badge mb-4">Why Abstriq</div>
            <h2 id="why-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100 mb-6 leading-tight">
              The Partner You&apos;ve Been
              <span className="block gradient-text">Looking For</span>
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed mb-8">
              We&apos;re not just a vendor. We&apos;re a strategic technology partner that invests in
              your success. Here&apos;s what sets Abstriq apart from the rest.
            </p>

            <div className="space-y-3">
              {[
                'No offshore project managers — direct engineer access',
                'English-first, timezone-flexible communication',
                'Fixed-price or Time & Material — you choose',
                '100% source code ownership, always',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500 shrink-0" />
                  <span className="text-slate-300 font-medium">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: USP cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {USPS.map((usp, i) => (
              <motion.div
                key={usp.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="glass-card p-5 card-hover"
              >
                <div className={`w-11 h-11 rounded-xl ${usp.iconBg} flex items-center justify-center mb-3`}>
                  <usp.icon className={`w-5 h-5 ${usp.iconColor}`} />
                </div>
                <h3 className="font-display font-bold text-slate-200 mb-2 text-sm">{usp.title}</h3>
                <p className="text-xs text-slate-500 mb-3 leading-relaxed">{usp.description}</p>
                <ul className="space-y-1">
                  {usp.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-xs text-slate-500">
                      <div className={`w-1.5 h-1.5 rounded-full ${usp.dotColor} shrink-0`} />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
