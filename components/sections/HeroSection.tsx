'use client';

import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight, Globe, Smartphone, Brain, Factory, ShoppingCart,
  BarChart3, Star, Check, Code2, Layers, Zap, Bot, Eye, Cpu,
  Package, CreditCard, Users, Settings, MessageSquare, Cloud,
  LineChart, Blocks, MonitorSmartphone, Wifi,
} from 'lucide-react';

/* ─── Lazy-load the Three.js neural network scene — never SSR ─────── */
const HeroScene = dynamic(() => import('./HeroScene'), {
  ssr: false,
  loading: () => null,
});

/* ─── Framer Motion stagger variants ──────────────────────────────── */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/* ─── Animated SVG underline ──────────────────────────────────────── */
function AnimatedUnderline() {
  const pathLength = useMotionValue(0);
  const spring = useSpring(pathLength, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const t = setTimeout(() => pathLength.set(1), 800);
    return () => clearTimeout(t);
  }, [pathLength]);

  return (
    <svg
      viewBox="0 0 360 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -bottom-2 left-0 w-full"
      aria-hidden="true"
    >
      <motion.path
        d="M4 10 C 80 3, 160 14, 240 8 S 320 2, 356 8"
        stroke="url(#uGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        style={{ pathLength: spring }}
      />
      <defs>
        <linearGradient id="uGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#FB923C" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ─── Sub-service marquee items ────────────────────────────────────── */
const SUBSERVICES = [
  { name: 'SaaS Platforms',         icon: Layers },
  { name: 'Corporate Websites',     icon: Globe },
  { name: 'Progressive Web Apps',   icon: MonitorSmartphone },
  { name: 'Headless Commerce',      icon: Code2 },
  { name: 'iOS Development',        icon: Smartphone },
  { name: 'Android Development',    icon: Smartphone },
  { name: 'React Native Apps',      icon: Blocks },
  { name: 'Flutter Apps',           icon: Zap },
  { name: 'LLM Integration',        icon: Brain },
  { name: 'AI Agents & Automation', icon: Bot },
  { name: 'RAG Systems',            icon: MessageSquare },
  { name: 'Computer Vision',        icon: Eye },
  { name: 'PLC & SCADA',            icon: Cpu },
  { name: 'IIoT Solutions',         icon: Wifi },
  { name: 'Smart Manufacturing',    icon: Factory },
  { name: 'Predictive Maintenance', icon: LineChart },
  { name: 'Shopify Development',    icon: ShoppingCart },
  { name: 'Custom E-commerce',      icon: Package },
  { name: 'Marketplace Platforms',  icon: Users },
  { name: 'Payment Integration',    icon: CreditCard },
  { name: 'Salesforce CRM',         icon: BarChart3 },
  { name: 'Odoo ERP',               icon: Settings },
  { name: 'Cloud Infrastructure',   icon: Cloud },
  { name: 'Custom CRM/ERP',         icon: Blocks },
];

/* ─── Component ───────────────────────────────────────────────────── */
export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-hero-mesh pt-20"
      aria-label="Hero"
    >
      {/* ── Neural network canvas — always rendered, mobile-aware internally ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <HeroScene />
      </div>

      {/* ── Cinematic vignette for content legibility ── */}
      <div
        className="absolute inset-0 z-1 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 60% at 50% 45%, transparent 20%, rgba(8,8,15,0.6) 100%)',
        }}
      />

      {/* ── Main content ── */}
      <div className="section-container relative z-10 py-20 w-full">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="flex justify-center mb-6">
            <div className="section-badge flex items-center gap-2">
              <span className="inline-flex rounded-full h-2 w-2 bg-orange-500 glow-pulse" />
              India&apos;s Premier Tech Services Company
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-slate-100 leading-tight tracking-tight mb-6"
          >
            We Build Digital Products
            <span className="block mt-1">
              That{' '}
              <span className="relative inline-block">
                <span className="gradient-text">Scale Globally</span>
                <AnimatedUnderline />
              </span>
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={fadeUp}
            className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Abstriq is India&apos;s premier technology partner for US, EU, and Indian enterprises.
            From web &amp; mobile apps to agentic AI and industrial automation — we engineer
            digital excellence end-to-end.
          </motion.p>

          {/* CTAs with micro-interactions */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link href="/services" className="cta-primary text-base py-4 px-8">
                Explore Our Services <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link href="/case-studies" className="cta-secondary text-base py-4 px-8">
                View Case Studies
              </Link>
            </motion.div>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-14"
          >
            <div className="flex items-center gap-2 glass-card px-4 py-2">
              <span className="text-base">🇺🇸</span>
              <span className="text-base">🇬🇧</span>
              <span className="text-base">🇮🇳</span>
              <span className="text-xs font-semibold text-slate-300 ml-1">Trusted Globally</span>
            </div>
            <div className="flex items-center gap-1.5 glass-card px-4 py-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
              <span className="text-xs font-semibold text-slate-300 ml-1">5.0 Rating</span>
            </div>
            {['No upfront cost', 'Dedicated team', '2-week start'].map((b) => (
              <div key={b} className="flex items-center gap-1.5 glass-card px-4 py-2">
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-300">{b}</span>
              </div>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-12 mb-12 sm:mb-16 border-t border-white/[0.07] pt-6 sm:pt-8"
          >
            {[
              { value: '150+', label: 'Projects Delivered' },
              { value: '50+', label: 'Global Clients' },
              { value: '98%', label: 'Retention Rate' },
              { value: '6+', label: 'Years Building' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-display font-black gradient-text">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Sub-services marquee */}
          <motion.div variants={fadeUp}>
            <p className="text-sm font-display font-semibold text-slate-500 mb-5 tracking-wide">
              Things we do at Abstriq
            </p>
            <div className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden">
              <div className="marquee-fade-l absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" />
              <div className="marquee-fade-r absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" />
              <div className="marquee-track">
                {[...SUBSERVICES, ...SUBSERVICES].map(({ name, icon: Icon }, i) => (
                  <div key={`${name}-${i}`} className="flex items-center gap-2 mx-6 shrink-0">
                    <Icon className="w-4 h-4 text-slate-600 shrink-0" />
                    <span className="text-sm font-medium text-slate-500 whitespace-nowrap">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Bottom wave matching body background ── */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-10">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z"
            fill="#08080F"
          />
        </svg>
      </div>
    </section>
  );
}
