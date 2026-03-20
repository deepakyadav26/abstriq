'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight, Linkedin, Award, Globe, Users, Target, Eye, Heart,
  MapPin, CheckCircle2, Sparkles, TrendingUp,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CTABand from '@/components/sections/CTABand';
import { COMPANY } from '@/lib/constants';

/* ─── Animation variants ─────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
};

/* ─── Data ───────────────────────────────────────────────────────────── */
const TIMELINE = [
  { year: '2018', title: 'Founded in Gurugram',               description: 'Abstriq was founded with a bold vision — to deliver world-class software engineering from India to global enterprises.' },
  { year: '2019', title: 'First US Client Onboarded',          description: 'Secured our first US-based enterprise client, validating our quality-first approach and setting the stage for transatlantic growth.' },
  { year: '2020', title: 'AI/ML Practice Launched',            description: 'Expanded into artificial intelligence and machine learning, building data pipelines, recommendation engines, and intelligent automation systems.' },
  { year: '2021', title: 'Crossed 25 Clients & Automation',    description: 'Scaled to 25+ active clients across North America and India, and launched our Industrial Automation division to serve manufacturing enterprises.' },
  { year: '2022', title: 'EU Market Expansion',                description: 'Entered the European Union market and implemented a comprehensive GDPR compliance framework, enabling us to serve EU enterprises confidently.' },
  { year: '2023', title: '100 Projects & 40+ Team Members',    description: 'Crossed the milestone of 100 completed projects and grew our team to 40+ engineers, designers, and strategists.' },
  { year: '2024', title: 'Agentic AI Practice Launched',       description: 'Launched our Agentic AI practice integrating LLMs, autonomous agents, RAG pipelines, and multi-model orchestration for enterprise clients.' },
  { year: '2025', title: '150+ Projects, 50+ Clients, 12+ Countries', description: 'Today Abstriq serves 50+ clients across 12 countries with 150+ successful projects and a team of 55+ passionate technologists.' },
];

const MISSION_VISION_VALUES = [
  {
    icon: Target, label: 'Mission', heading: 'Our Purpose',
    body: 'Deliver transformative technology solutions that create measurable business impact for clients worldwide — through engineering excellence, strategic thinking, and relentless execution.',
    gradient: 'from-orange-500/20 to-red-500/10',
    iconColor: 'text-orange-400', iconBg: 'bg-orange-500/15',
  },
  {
    icon: Eye, label: 'Vision', heading: 'Our North Star',
    body: "To be the most trusted technology partner for global enterprises seeking innovation, quality, and reliability — proving that the world's best engineering talent is right here in India.",
    gradient: 'from-blue-500/20 to-indigo-500/10',
    iconColor: 'text-blue-400', iconBg: 'bg-blue-500/15',
  },
  {
    icon: Heart, label: 'Values', heading: 'What We Stand For',
    body: null,
    values: [
      { name: 'Innovation', desc: 'We challenge conventional thinking and explore better ways.' },
      { name: 'Integrity',  desc: 'Honest, transparent, and accountable in everything we do.' },
      { name: 'Client-First', desc: 'Your success is our success — always.' },
      { name: 'Excellence',   desc: "We refuse to ship anything we wouldn't be proud of." },
      { name: 'Collaboration',desc: 'Great products are built by great teams, not individuals.' },
    ],
    gradient: 'from-purple-500/20 to-pink-500/10',
    iconColor: 'text-purple-400', iconBg: 'bg-purple-500/15',
  },
];

const TEAM = [
  { initials: 'AS',  name: 'Arjun Sharma',    title: 'Chief Executive Officer',      bio: 'Engineering leader with 15+ years building global software products, previously at Infosys and two VC-backed startups.',                gradient: 'from-orange-500 to-red-500' },
  { initials: 'PP',  name: 'Priya Patel',     title: 'Chief Technology Officer',     bio: 'Full-stack architect specializing in distributed systems and cloud-native platforms; ex-Google and ThoughtWorks.',                       gradient: 'from-blue-500 to-indigo-500' },
  { initials: 'RK',  name: 'Ravi Kumar',      title: 'Head of AI',                   bio: 'AI/ML researcher turned practitioner; built LLM-powered products used by Fortune 500 companies across healthcare and finance.',         gradient: 'from-purple-500 to-indigo-500' },
  { initials: 'ANS', name: 'Ananya Singh',    title: 'Head of Design',               bio: 'Product designer with a background in cognitive psychology, obsessed with crafting digital experiences that feel effortless.',          gradient: 'from-pink-500 to-rose-500' },
  { initials: 'VM',  name: 'Vikram Malhotra', title: 'Head of Automation',           bio: 'Industrial engineer with 12+ years in SCADA, PLC programming, and IIoT implementations across automotive and pharma sectors.',        gradient: 'from-emerald-500 to-teal-500' },
  { initials: 'DN',  name: 'Deepika Nair',    title: 'VP Business Development',      bio: 'Sales and partnerships leader who has scaled tech services companies from $1M to $15M ARR across US and European markets.',            gradient: 'from-amber-500 to-orange-500' },
];

const CULTURE_HIGHLIGHTS = [
  { icon: Globe,     label: 'Remote-Friendly', desc: 'Work from anywhere in India' },
  { icon: TrendingUp,label: 'Learning Budget',  desc: '$1,000/year for growth' },
  { icon: Heart,     label: 'Health Insurance', desc: 'Comprehensive family coverage' },
  { icon: Sparkles,  label: 'Flexible Hours',   desc: 'Core hours 11am–5pm IST' },
  { icon: Users,     label: 'Team Retreats',    desc: 'Quarterly team meetups' },
  { icon: Award,     label: 'Conference Talks', desc: 'We sponsor speaker programs' },
];

const CERTIFICATIONS = [
  { name: 'AWS Partner',          gradient: 'from-yellow-500/20 to-orange-500/10', text: 'text-yellow-400' },
  { name: 'Google Cloud Partner', gradient: 'from-blue-500/20 to-green-500/10',   text: 'text-blue-400' },
  { name: 'Microsoft Azure',      gradient: 'from-blue-600/20 to-cyan-500/10',    text: 'text-sky-400' },
  { name: 'Shopify Partner',      gradient: 'from-green-500/20 to-emerald-500/10',text: 'text-emerald-400' },
  { name: 'MongoDB Partner',      gradient: 'from-green-600/20 to-teal-500/10',   text: 'text-green-400' },
  { name: 'Meta Business',        gradient: 'from-blue-700/20 to-indigo-500/10',  text: 'text-indigo-400' },
];

/* ─── Section wrapper with scroll-triggered stagger ─────────────────── */
function SectionRef({ children, className = '', style, ...rest }: { children: React.ReactNode; className?: string; style?: React.CSSProperties; 'aria-labelledby'?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </motion.section>
  );
}

/* ─── Component ──────────────────────────────────────────────────────── */
export default function AboutClient() {
  return (
    <>
      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24"
        style={{ background: '#08080F' }}
        aria-labelledby="about-hero-heading"
      >
        <div className="absolute inset-0 bg-dot-grid opacity-40" />
        <div className="gradient-orb gradient-orb-orange absolute -top-32 -left-32 w-96 h-96" />
        <div className="gradient-orb gradient-orb-blue  absolute  top-0  right-0 w-80 h-80" />

        <div className="section-container relative z-10">
          <Breadcrumbs crumbs={[{ name: 'About', href: '/about' }]} />

          <div className="mt-10 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="section-badge mb-4"
            >
              <MapPin className="w-3.5 h-3.5" />
              Gurugram, India · Est. 2018
            </motion.div>

            <motion.h1
              id="about-hero-heading"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black text-slate-100 leading-[1.05] mb-6"
            >
              About{' '}
              <span className="gradient-text">Abstriq</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-xl text-slate-400 leading-relaxed max-w-3xl"
            >
              Founded in 2018 in Gurugram, India, Abstriq was built on a single conviction: that world-class software engineering should be accessible to every ambitious business, regardless of where they are in the world. From a small team of four engineers, we have grown into a 55-person technology powerhouse — delivering web platforms, mobile apps, agentic AI systems, and industrial automation solutions to clients across the US, EU, and India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link href="/contact" className="cta-primary">
                Work With Us <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/careers" className="cta-secondary">
                Join Our Team <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ─────────────────────────────────────────────────── */}
      <section
        className="py-12"
        style={{ background: 'linear-gradient(90deg, #0C0C1A, #080810, #0C0C1A)' }}
        aria-label="Company statistics"
      >
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-center"
          >
            {[
              { value: '150+', label: 'Projects Delivered' },
              { value: '50+',  label: 'Global Clients' },
              { value: '12+',  label: 'Countries Served' },
              { value: '55+',  label: 'Team Members' },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-4xl font-display font-black gradient-text mb-1"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(249,115,22,0.4))' }}
                >
                  {stat.value}
                </div>
                <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TIMELINE ────────────────────────────────────────────────────── */}
      <SectionRef
        className="section-padding relative overflow-hidden"
        style={{ background: '#0C0C1A' } as React.CSSProperties}
        aria-labelledby="timeline-heading"
      >
        <div className="absolute inset-0 bg-line-grid opacity-20" />
        <div className="section-container relative z-10">
          <motion.div variants={fadeUp} className="text-center mb-16">
            <div className="section-badge mb-3">
              <TrendingUp className="w-3.5 h-3.5" />
              Our Journey
            </div>
            <h2 id="timeline-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100">
              The Abstriq <span className="gradient-text">Story</span>
            </h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              Seven years of building, learning, and delivering — milestone by milestone.
            </p>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            {/* Vertical accent line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500/60 via-orange-500/20 to-transparent hidden sm:block" />

            <div className="space-y-8">
              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  variants={fadeUp}
                  className="relative flex gap-6 sm:gap-8"
                >
                  <div className="relative z-10 shrink-0 w-16 sm:w-16 flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-orange-500 mt-1" style={{ boxShadow: '0 0 0 4px rgba(249,115,22,0.2), 0 0 16px rgba(249,115,22,0.4)' }} />
                  </div>
                  <div className="glass-card p-5 flex-1 mb-2">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {item.year}
                      </span>
                      <h3 className="font-display font-bold text-slate-200 text-base">{item.title}</h3>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </SectionRef>

      {/* ── MISSION / VISION / VALUES ───────────────────────────────────── */}
      <SectionRef
        className="section-padding relative overflow-hidden"
        style={{ background: '#08080F' } as React.CSSProperties}
        aria-labelledby="mvv-heading"
      >
        <div className="absolute inset-0 bg-dot-grid opacity-40" />
        <div className="section-container relative z-10">
          <motion.div variants={fadeUp} className="text-center mb-14">
            <div className="section-badge mb-3">
              <Target className="w-3.5 h-3.5" />
              What Drives Us
            </div>
            <h2 id="mvv-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100">
              Mission, Vision &amp; <span className="gradient-text">Values</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MISSION_VISION_VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  className={`glass-card p-7 flex flex-col gap-4 bg-gradient-to-br ${item.gradient}`}
                >
                  <div className={`w-12 h-12 rounded-2xl ${item.iconBg} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${item.iconColor}`} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{item.label}</span>
                    <h3 className="text-xl font-display font-bold text-slate-200 mt-1">{item.heading}</h3>
                  </div>
                  {item.body ? (
                    <p className="text-slate-400 leading-relaxed text-sm">{item.body}</p>
                  ) : (
                    <ul className="space-y-2.5 mt-1">
                      {item.values?.map((v) => (
                        <li key={v.name} className="flex gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                          <span>
                            <span className="font-semibold text-slate-300">{v.name}: </span>
                            <span className="text-slate-500">{v.desc}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </SectionRef>

      {/* ── LEADERSHIP ──────────────────────────────────────────────────── */}
      <SectionRef
        className="section-padding relative overflow-hidden"
        style={{ background: '#0C0C1A' } as React.CSSProperties}
        aria-labelledby="leadership-heading"
      >
        <div className="absolute inset-0 bg-line-grid opacity-15" />
        <div className="section-container relative z-10">
          <motion.div variants={fadeUp} className="text-center mb-14">
            <div className="section-badge mb-3">
              <Users className="w-3.5 h-3.5" />
              The People
            </div>
            <h2 id="leadership-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100">
              Leadership <span className="gradient-text">Team</span>
            </h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              Experienced operators, engineers, and strategists who have built and scaled technology products globally.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeUp}
                className="glass-card p-6 group card-hover"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center shrink-0 shadow-lg`}>
                    <span className="text-white font-display font-black text-sm">{member.initials}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-slate-200 text-base leading-tight">{member.name}</h3>
                    <p className="text-xs text-orange-400 font-semibold mt-0.5">{member.title}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed mt-4">{member.bio}</p>
                <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs text-slate-600">Abstriq Leadership</span>
                  <a
                    href={COMPANY.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="text-slate-500 hover:text-blue-400 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionRef>

      {/* ── CULTURE ─────────────────────────────────────────────────────── */}
      <SectionRef
        className="section-padding relative overflow-hidden"
        style={{ background: '#08080F' } as React.CSSProperties}
        aria-labelledby="culture-heading"
      >
        <div className="gradient-orb gradient-orb-orange absolute -bottom-20 -right-20 w-80 h-80 opacity-15" />
        <div className="section-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div variants={fadeUp}>
              <div className="section-badge mb-4">
                <Heart className="w-3.5 h-3.5" />
                Life at Abstriq
              </div>
              <h2 id="culture-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100 mb-6">
                Where Great Work <span className="gradient-text">Happens</span>
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  At Abstriq, we believe the best products are built by people who feel trusted, valued, and genuinely excited about their work. We hire curious problem-solvers and give them the autonomy to do their best work — without the bureaucracy of large corporations.
                </p>
                <p>
                  We have built a learning culture from day one. Every team member gets a dedicated learning budget, access to industry conferences, internal knowledge-sharing sessions, and mentorship from senior engineers. Growth is not a perk — it&apos;s the default.
                </p>
                <p>
                  With clients across the US, EU, and India, our team operates with a global mindset. We write documentation in English, run processes that work across time zones, and actively participate in the international tech community.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={stagger}
              className="grid grid-cols-2 gap-4"
            >
              {CULTURE_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    variants={fadeUp}
                    className="glass-card p-5 flex flex-col gap-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-orange-500/15 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-orange-400" />
                    </div>
                    <div className="font-display font-bold text-slate-200 text-sm">{item.label}</div>
                    <div className="text-xs text-slate-500">{item.desc}</div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </SectionRef>

      {/* ── CERTIFICATIONS ──────────────────────────────────────────────── */}
      <SectionRef
        className="section-padding relative overflow-hidden"
        style={{ background: '#0C0C1A' } as React.CSSProperties}
        aria-labelledby="cert-heading"
      >
        <div className="absolute inset-0 bg-dot-grid opacity-30" />
        <div className="section-container relative z-10">
          <motion.div variants={fadeUp} className="text-center mb-12">
            <div className="section-badge mb-3">
              <Award className="w-3.5 h-3.5" />
              Certifications &amp; Partnerships
            </div>
            <h2 id="cert-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100">
              Trusted <span className="gradient-text">Partners</span>
            </h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              We are officially recognized by the platforms and cloud providers we work with every day.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <motion.div
                key={cert.name}
                variants={fadeUp}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={`glass-card px-5 py-7 flex flex-col items-center gap-3 text-center bg-gradient-to-br ${cert.gradient} cursor-pointer group hover:border-white/[0.15] hover:shadow-lg hover:shadow-white/[0.03]`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-white/[0.06] flex items-center justify-center group-hover:bg-white/[0.12] transition-colors duration-300`}>
                  <Award className={`w-7 h-7 ${cert.text} group-hover:scale-110 transition-transform duration-300`} />
                </div>
                <span className={`text-sm font-bold leading-tight ${cert.text}`}>{cert.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionRef>

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <CTABand
        title="Ready to Build Together?"
        subtitle="Whether you want to join our team or partner with us on your next project — we'd love to hear from you."
        primaryText="Join Our Team"
        primaryHref="/careers"
        secondaryText="Work With Us"
        secondaryHref="/contact"
      />
    </>
  );
}
