'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const STATS = [
  { value: 150, suffix: '+', label: 'Projects Delivered', description: 'Across 12+ countries worldwide' },
  { value: 50, suffix: '+', label: 'Global Clients', description: 'US, EU, and Indian enterprises' },
  { value: 6, suffix: '+', label: 'Years in Business', description: 'Founded in 2018' },
  { value: 98, suffix: '%', label: 'Client Retention', description: 'Long-term partnerships that grow' },
];

function Counter({ value, suffix, duration = 2 }: { value: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = value / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export default function StatsCounter() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0C0C1A 0%, #08080F 50%, #0C0C1A 100%)' }}
      aria-label="Company statistics"
    >
      <div className="absolute inset-0 bg-dot-grid-dark" />
      {/* Neon glow blobs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 gradient-orb gradient-orb-orange opacity-10" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 gradient-orb gradient-orb-blue opacity-10" />

      <div className="section-container section-padding relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center group">
              <div
                className="text-3xl sm:text-5xl lg:text-6xl font-display font-black mb-1 sm:mb-2 gradient-text"
                style={{ filter: 'drop-shadow(0 0 24px rgba(249,115,22,0.35))' }}
              >
                {inView ? <Counter value={stat.value} suffix={stat.suffix} /> : `0${stat.suffix}`}
              </div>
              <div className="text-sm sm:text-lg font-display font-semibold text-slate-200 mb-0.5 sm:mb-1">{stat.label}</div>
              <div className="text-xs sm:text-sm text-slate-500 hidden sm:block">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
