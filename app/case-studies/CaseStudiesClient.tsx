'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Filter, TrendingUp, Users, Globe, RefreshCw } from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CTABand from '@/components/sections/CTABand';
import { CASE_STUDIES } from '@/data/caseStudies';

const SERVICE_FILTERS = [
  { label: 'All Services', value: 'all' },
  { label: 'E-commerce', value: 'ecommerce-development' },
  { label: 'Agentic AI', value: 'agentic-ai-solutions' },
  { label: 'Industrial Automation', value: 'industrial-automation' },
  { label: 'Web Development', value: 'web-development' },
  { label: 'App Development', value: 'app-development' },
];

const INDUSTRY_FILTERS = [
  { label: 'All Industries', value: 'all' },
  { label: 'E-commerce & Retail', value: 'E-commerce & Retail' },
  { label: 'Healthcare', value: 'Healthcare & Life Sciences' },
  { label: 'Manufacturing', value: 'Manufacturing & Industrial' },
  { label: 'EdTech', value: 'Education & EdTech' },
  { label: 'Fintech', value: 'Fintech & Banking' },
];

const SERVICE_COLORS: Record<string, string> = {
  'ecommerce-development': 'from-emerald-500 to-teal-600',
  'agentic-ai-solutions': 'from-violet-500 to-purple-600',
  'industrial-automation': 'from-amber-500 to-orange-600',
  'web-development': 'from-blue-500 to-indigo-600',
  'app-development': 'from-rose-500 to-pink-600',
};

const RESULTS_BAND = [
  { icon: TrendingUp, value: '150+', label: 'Projects Delivered', color: 'text-orange-400' },
  { icon: Globe, value: '$2.5B+', label: 'Client Revenue Generated', color: 'text-emerald-400' },
  { icon: RefreshCw, value: '98%', label: 'Client Retention Rate', color: 'text-violet-400' },
  { icon: Users, value: '12+', label: 'Countries Served', color: 'text-blue-400' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function CaseStudiesClient() {
  const [activeService, setActiveService] = useState('all');
  const [activeIndustry, setActiveIndustry] = useState('all');

  const filteredStudies = useMemo(() => {
    return CASE_STUDIES.filter((cs) => {
      const serviceMatch = activeService === 'all' || cs.service === activeService;
      const industryMatch = activeIndustry === 'all' || cs.client.industry === activeIndustry;
      return serviceMatch && industryMatch;
    });
  }, [activeService, activeIndustry]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-20" style={{ background: '#08080F' }}>
        <div className="absolute inset-0 bg-dot-grid opacity-40" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] gradient-orb gradient-orb-orange opacity-20" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] gradient-orb gradient-orb-blue opacity-15" />

        <div className="section-container relative z-10">
          <div className="mb-6">
            <Breadcrumbs crumbs={[{ name: 'Case Studies', href: '/case-studies' }]} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="section-badge mb-4">
              <TrendingUp className="w-4 h-4" />
              Real Results, Real Clients
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-100 mb-6 leading-tight">
              Our Work{' '}
              <span className="gradient-text">Speaks for Itself</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl">
              From headless Shopify stores to HIPAA-compliant AI systems and IIoT predictive
              maintenance platforms — here's how Abstriq has delivered measurable business outcomes
              for clients across three continents.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Results Band */}
      <section className="py-14" style={{ background: '#0C0C1A' }} aria-label="Key metrics">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 lg:gap-12">
            {RESULTS_BAND.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className={`w-7 h-7 mx-auto mb-3 ${stat.color}`} />
                <div className={`text-3xl sm:text-4xl font-display font-black mb-1 ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Row + Case Study Grid */}
      <section className="section-padding relative overflow-hidden" style={{ background: '#0C0C1A' }} aria-labelledby="case-studies-heading">
        <div className="absolute inset-0 bg-line-grid opacity-30" />
        <div className="section-container relative z-10">

          {/* Filters */}
          <div className="mb-10 space-y-4">
            {/* Service filter */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 mr-1">
                <Filter className="w-4 h-4" />
                Service:
              </div>
              {SERVICE_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setActiveService(f.value)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                    activeService === f.value
                      ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20'
                      : 'bg-white/[0.05] text-slate-400 border-white/[0.08] hover:border-orange-500/30 hover:text-orange-400'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Industry filter */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 mr-1">
                <Globe className="w-4 h-4" />
                Industry:
              </div>
              {INDUSTRY_FILTERS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setActiveIndustry(f.value)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                    activeIndustry === f.value
                      ? 'bg-white/10 text-white border-white/20 shadow-md shadow-white/5'
                      : 'bg-white/[0.05] text-slate-400 border-white/[0.08] hover:border-white/20 hover:text-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="mb-6 flex items-center justify-between">
            <h2 id="case-studies-heading" className="text-sm font-semibold text-slate-500">
              Showing <span className="text-slate-100">{filteredStudies.length}</span>{' '}
              {filteredStudies.length === 1 ? 'case study' : 'case studies'}
            </h2>
          </div>

          {/* Grid */}
          {filteredStudies.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">No case studies match the selected filters.</p>
              <button
                onClick={() => { setActiveService('all'); setActiveIndustry('all'); }}
                className="mt-4 cta-secondary text-sm"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {filteredStudies.map((cs) => (
                <motion.div key={cs.slug} variants={cardVariants}>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="glass-card card-hover block overflow-hidden group h-full"
                    aria-label={`Read case study: ${cs.title}`}
                  >
                    {/* Colored top metric band */}
                    <div className={`bg-gradient-to-r ${SERVICE_COLORS[cs.service] ?? 'from-gray-500 to-gray-600'} p-5`}>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-3xl font-display font-black text-white leading-none">
                            {cs.results[0].value}
                          </div>
                          <div className="text-sm text-white/80 mt-1 font-medium">
                            {cs.results[0].metric}
                          </div>
                        </div>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white border border-white/20 shrink-0">
                          {cs.client.industry.split(' & ')[0]}
                        </span>
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="p-5 flex flex-col gap-4 flex-1">
                      <div>
                        <h3 className="font-display font-bold text-slate-100 text-base leading-snug group-hover:text-orange-400 transition-colors line-clamp-2">
                          {cs.title}
                        </h3>
                        <p className="text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                          {cs.summary.split('.')[0] + '.'}
                        </p>
                      </div>

                      {/* Meta row */}
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-slate-400">{cs.client.name}</span>
                        <span>·</span>
                        <span>{cs.client.location}</span>
                      </div>

                      {/* Service tag */}
                      <div>
                        <span className="section-badge text-xs py-1 px-3">
                          {cs.serviceLabel}
                        </span>
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-1.5">
                        {cs.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="tech-badge">
                            {tech}
                          </span>
                        ))}
                        {cs.technologies.length > 3 && (
                          <span className="tech-badge">
                            +{cs.technologies.length - 3} more
                          </span>
                        )}
                      </div>

                      {/* CTA */}
                      <div className="mt-auto pt-2 flex items-center justify-between border-t border-white/[0.06]">
                        <span className="text-xs text-slate-500">
                          {new Date(cs.published).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </span>
                        <span className="text-sm font-semibold text-orange-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                          Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <CTABand
        title="Ready to Be Our Next Success Story?"
        subtitle="Join 150+ companies across 12 countries that have partnered with Abstriq to build technology that drives real business outcomes."
        primaryText="Start Your Project"
        primaryHref="/contact"
        secondaryText="View All Services"
        secondaryHref="/services"
      />
    </>
  );
}
