'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Map, Paintbrush, Code2, Rocket, HeartHandshake, ChevronDown } from 'lucide-react';

const STEPS = [
  {
    icon: Search,
    step: '01',
    title: 'Discovery & Consultation',
    summary: 'Deep-dive into your business goals, challenges, and technical requirements.',
    detail: 'We begin with structured stakeholder interviews, competitive landscape analysis, and user persona development. Our discovery phase produces a comprehensive technical requirements document that serves as the single source of truth for the entire project.',
  },
  {
    icon: Map,
    step: '02',
    title: 'Strategy & Planning',
    summary: 'Define project scope, architecture, milestones, and success metrics.',
    detail: 'Our architects design the system architecture, technology stack selection, and project roadmap. We break down the work into 2-week sprints, define acceptance criteria, and establish risk mitigation strategies before writing a single line of code.',
  },
  {
    icon: Paintbrush,
    step: '03',
    title: 'Design & Prototyping',
    summary: 'High-fidelity UI/UX designs and interactive prototypes for stakeholder alignment.',
    detail: 'Our design team creates comprehensive design systems, high-fidelity Figma prototypes, and conducts usability testing sessions. We ensure every interaction is intuitive, accessible (WCAG 2.1 AA), and aligned with your brand identity before development starts.',
  },
  {
    icon: Code2,
    step: '04',
    title: 'Development & Testing',
    summary: 'Agile development with continuous integration, code reviews, and automated testing.',
    detail: 'Development happens in 2-week sprints with daily standups, weekly demos, and continuous code reviews. We maintain 80%+ test coverage, run automated CI/CD pipelines, and provide real-time progress visibility through your dedicated project dashboard.',
  },
  {
    icon: Rocket,
    step: '05',
    title: 'Deployment & Launch',
    summary: 'Zero-downtime deployment with monitoring, analytics, and performance optimization.',
    detail: 'We set up production infrastructure, configure monitoring & alerting (Datadog, Sentry), integrate analytics, and execute a comprehensive launch checklist. Our DevOps team handles everything from DNS configuration to CDN setup for optimal global performance.',
  },
  {
    icon: HeartHandshake,
    step: '06',
    title: 'Support & Optimization',
    summary: 'Ongoing maintenance, feature enhancements, and continuous performance improvements.',
    detail: 'Post-launch, we provide tiered support packages — from basic bug fixes to proactive optimization sprints. We monitor performance metrics, analyze user behavior, and continuously iterate to improve conversion rates, load times, and user satisfaction scores.',
  },
];

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section
      className="section-padding relative overflow-hidden"
      style={{ background: '#0C0C1A' }}
      aria-labelledby="process-heading"
    >
      <div className="absolute inset-0 bg-line-grid opacity-25" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      <div className="section-container relative z-10">
        <div className="text-center mb-14">
          <div className="section-badge mb-4">How We Work</div>
          <h2 id="process-heading" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-100 mb-4">
            Our <span className="gradient-text">Proven Process</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A battle-tested, transparent workflow that delivers predictable results —
            from initial concept to live product.
          </p>
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          {STEPS.map((step, i) => (
            <button
              key={step.step}
              onClick={() => setActiveStep(activeStep === i ? null : i)}
              className="w-full glass-card p-5 text-left group hover:border-orange-500/30 transition-all"
              aria-expanded={activeStep === i}
            >
              <div className="flex items-center gap-4">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-orange-500/15 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <step.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-bold text-orange-400 font-mono">{step.step}</span>
                    <h3 className="font-display font-bold text-slate-200 text-base">{step.title}</h3>
                  </div>
                  <p className="text-sm text-slate-500">{step.summary}</p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${activeStep === i ? 'rotate-180' : ''}`}
                />
              </div>

              <AnimatePresence>
                {activeStep === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 pl-4 pr-4 sm:pl-16 sm:pr-6 pb-1">
                      <p className="text-slate-400 text-sm leading-relaxed border-l-2 border-orange-500/30 pl-4">
                        {step.detail}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
