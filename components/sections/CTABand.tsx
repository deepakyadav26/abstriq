'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';

interface CTABandProps {
  title?: string;
  subtitle?: string;
  primaryText?: string;
  primaryHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
}

export default function CTABand({
  title = 'Ready to Build Something Exceptional?',
  subtitle = "Let's discuss your project and create a roadmap to digital success. Free 45-minute consultation — no strings attached.",
  primaryText = 'Schedule a Free Consultation',
  primaryHref = '/contact',
  secondaryText = 'View Our Work',
  secondaryHref = '/case-studies',
}: CTABandProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-20 sm:py-28"
      style={{ background: 'linear-gradient(135deg, #EA580C 0%, #C2410C 40%, #9A1B0A 100%)' }}
      aria-label="Call to action"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-dot-grid opacity-10" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-400/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-red-500/20 blur-3xl" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />

      {/* Floating shapes */}
      <div className="absolute top-8 left-[10%] w-16 h-16 border-2 border-white/20 rounded-2xl rotate-12 animate-float" />
      <div className="absolute bottom-8 right-[15%] w-12 h-12 border-2 border-white/20 rounded-xl -rotate-6 animate-float-delayed" />
      <div className="absolute top-1/2 left-[5%] w-8 h-8 bg-white/10 rounded-full animate-float" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-black text-white mb-4 leading-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-orange-100 mb-6 sm:mb-8 leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-semibold py-4 px-8 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-black/10"
            >
              <Calendar className="w-5 h-5" />
              {primaryText}
            </Link>
            <Link href={secondaryHref} className="cta-ghost justify-center py-4 px-8">
              {secondaryText} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-sm text-orange-200 mt-6">
            ✦ No credit card required &nbsp;·&nbsp; Response within 24 hours &nbsp;·&nbsp; Free consultation
          </p>
        </motion.div>
      </div>
    </section>
  );
}
