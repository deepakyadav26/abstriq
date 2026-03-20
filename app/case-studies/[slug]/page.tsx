import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Quote,
  MapPin,
  Building2,
  Users,
  Layers,
  ExternalLink,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import CTABand from '@/components/sections/CTABand';
import { CASE_STUDIES } from '@/data/caseStudies';
import { COMPANY } from '@/lib/constants';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return { title: 'Case Study Not Found | Abstriq' };

  return {
    title: `${cs.title} | Abstriq Case Studies`,
    description: cs.summary,
    alternates: { canonical: `${COMPANY.siteUrl}/case-studies/${cs.slug}` },
    openGraph: {
      title: cs.title,
      description: cs.summary,
      url: `${COMPANY.siteUrl}/case-studies/${cs.slug}`,
      images: [{ url: cs.thumbnail, width: 1200, height: 630 }],
    },
  };
}

const SERVICE_GRADIENTS: Record<string, string> = {
  'ecommerce-development': 'from-emerald-500 to-teal-600',
  'agentic-ai-solutions': 'from-violet-500 to-purple-600',
  'industrial-automation': 'from-amber-500 to-orange-600',
  'web-development': 'from-blue-500 to-indigo-600',
  'app-development': 'from-rose-500 to-pink-600',
};

const SERVICE_BADGE_COLORS: Record<string, string> = {
  'ecommerce-development': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'agentic-ai-solutions': 'bg-violet-50 text-violet-700 border-violet-200',
  'industrial-automation': 'bg-amber-50 text-amber-700 border-amber-200',
  'web-development': 'bg-blue-50 text-blue-700 border-blue-200',
  'app-development': 'bg-rose-50 text-rose-700 border-rose-200',
};

const RESULT_ACCENT_COLORS = [
  'border-t-orange-500',
  'border-t-emerald-500',
  'border-t-violet-500',
  'border-t-blue-500',
];

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) notFound();

  const prevStudy = cs.prevSlug ? CASE_STUDIES.find((c) => c.slug === cs.prevSlug) : null;
  const nextStudy = cs.nextSlug ? CASE_STUDIES.find((c) => c.slug === cs.nextSlug) : null;

  const gradient = SERVICE_GRADIENTS[cs.service] ?? 'from-gray-500 to-gray-600';
  const badgeColor = SERVICE_BADGE_COLORS[cs.service] ?? 'bg-gray-50 text-gray-700 border-gray-200';

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cs.title,
    description: cs.summary,
    author: {
      '@type': 'Organization',
      name: COMPANY.name,
      url: COMPANY.siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY.name,
      url: COMPANY.siteUrl,
      logo: { '@type': 'ImageObject', url: `${COMPANY.siteUrl}/images/logo.svg` },
    },
    datePublished: cs.published,
    url: `${COMPANY.siteUrl}/case-studies/${cs.slug}`,
    image: cs.thumbnail,
  };

  return (
    <>
      <JsonLd data={caseStudySchema} />

      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${gradient} pt-24 pb-12 sm:pt-28 sm:pb-16`}>
        <div className="absolute inset-0 bg-dot-grid opacity-15" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-black/10 blur-3xl" />

        <div className="section-container relative z-10">
          {/* Breadcrumbs */}
          <div className="mb-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-white/70 flex-wrap">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="text-white/40">/</span>
              <Link href="/case-studies" className="hover:text-white transition-colors">Case Studies</Link>
              <span className="text-white/40">/</span>
              <span className="text-white font-medium line-clamp-1">{cs.client.name}</span>
            </nav>
          </div>

          {/* Industry badge */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-white/20 text-white border border-white/25">
              <Building2 className="w-3.5 h-3.5" />
              {cs.client.industry}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white mb-6 leading-tight max-w-4xl">
            {cs.title}
          </h1>

          {/* Service chip */}
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-black/20 text-white border border-white/20">
              <Layers className="w-3.5 h-3.5" />
              {cs.serviceLabel}
            </span>
          </div>

          {/* Top 3 metrics strip */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl">
            {cs.results.slice(0, 3).map((result) => (
              <div
                key={result.metric}
                className="text-center p-4 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20"
              >
                <div className="text-2xl sm:text-3xl font-display font-black text-white">
                  {result.value}
                </div>
                <div className="text-xs text-white/70 mt-1 font-medium leading-tight">
                  {result.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section-padding bg-white" aria-labelledby="overview-heading">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Left: Text */}
            <div className="lg:col-span-2">
              <div className="section-badge mb-4">Project Overview</div>
              <h2 id="overview-heading" className="text-3xl font-display font-bold text-gray-900 mb-6">
                About the Client
              </h2>
              {cs.overview.split('\n\n').map((para, i) => (
                <p key={i} className="text-gray-600 leading-relaxed mb-4 text-[1.0625rem]">
                  {para.trim()}
                </p>
              ))}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {cs.tags.map((tag) => (
                  <span key={tag} className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${badgeColor}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Metadata card */}
            <div className="lg:col-span-1">
              <div className="glass-card p-6 sticky top-28">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
                  Project Details
                </h3>
                <dl className="space-y-4">
                  <div>
                    <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Client</dt>
                    <dd className="font-semibold text-gray-900">{cs.client.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      <MapPin className="w-3 h-3 inline mr-1" />Location
                    </dt>
                    <dd className="font-medium text-gray-700">{cs.client.location}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      <Users className="w-3 h-3 inline mr-1" />Company Size
                    </dt>
                    <dd className="font-medium text-gray-700">{cs.client.size}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Industry</dt>
                    <dd className="font-medium text-gray-700">{cs.client.industry}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Service</dt>
                    <dd>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${badgeColor}`}>
                        {cs.serviceLabel}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Technologies</dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {cs.technologies.map((tech) => (
                        <span key={tech} className="tech-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Published</dt>
                    <dd className="text-sm text-gray-600">
                      {new Date(cs.published).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="section-padding bg-gray-50 relative overflow-hidden" aria-labelledby="challenge-heading">
        <div className="absolute inset-0 bg-line-grid opacity-30" />
        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            <div className="section-badge mb-4">The Challenge</div>
            <h2 id="challenge-heading" className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-8">
              What Was Holding{' '}
              <span className="gradient-text">{cs.client.name}</span> Back
            </h2>
            {cs.challenge.split('\n\n').map((para, i) => (
              <p key={i} className="text-gray-600 leading-relaxed mb-5 text-[1.0625rem]">
                {para.trim()}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section-padding bg-white" aria-labelledby="solution-heading">
        <div className="section-container">
          <div className="max-w-3xl">
            <div className="section-badge mb-4">Our Solution</div>
            <h2 id="solution-heading" className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-8">
              How Abstriq{' '}
              <span className="gradient-text">Solved It</span>
            </h2>
            {cs.solution.split('\n\n').map((para, i) => (
              <p key={i} className="text-gray-600 leading-relaxed mb-5 text-[1.0625rem]">
                {para.trim()}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="section-padding bg-gray-900 relative overflow-hidden" aria-labelledby="architecture-heading">
        <div className="absolute inset-0 bg-dot-grid-dark opacity-60" />
        <div className="absolute top-0 right-0 w-96 h-96 gradient-orb gradient-orb-orange opacity-10" />
        <div className="section-container relative z-10">
          <div className="section-badge section-badge-dark mb-4">Technical Architecture</div>
          <h2 id="architecture-heading" className="text-3xl sm:text-4xl font-display font-bold text-white mb-10">
            How We Built It
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl">
            {cs.architecture.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/8 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="section-padding bg-white" aria-labelledby="results-heading">
        <div className="section-container">
          <div className="section-badge mb-4">Measurable Results</div>
          <h2 id="results-heading" className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-10">
            The Numbers That Matter
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cs.results.map((result, i) => (
              <div
                key={result.metric}
                className={`glass-card p-6 border-t-4 ${RESULT_ACCENT_COLORS[i] ?? 'border-t-orange-500'}`}
              >
                <div className="text-4xl font-display font-black text-gray-900 mb-1">
                  {result.value}
                </div>
                <div className="text-base font-semibold text-gray-700 mb-2">{result.metric}</div>
                <p className="text-sm text-gray-500 leading-relaxed">{result.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-14 bg-gray-50" aria-labelledby="tech-heading">
        <div className="section-container">
          <h2 id="tech-heading" className="text-2xl font-display font-bold text-gray-900 mb-6">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-3">
            {cs.technologies.map((tech) => (
              <span key={tech} className="tech-badge text-sm py-2 px-4">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="section-padding bg-white relative overflow-hidden" aria-labelledby="testimonial-heading">
        <div className="absolute inset-0 bg-dot-grid opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] gradient-orb gradient-orb-orange opacity-10" />
        <div className="section-container relative z-10">
          <div className="max-w-3xl mx-auto">
            <h2 id="testimonial-heading" className="sr-only">Client Testimonial</h2>
            <div className="glass-card p-8 sm:p-12 text-center relative">
              {/* Big quote mark */}
              <div className="absolute top-6 left-8 text-orange-200 select-none pointer-events-none">
                <Quote className="w-16 h-16" aria-hidden="true" />
              </div>
              <blockquote className="relative z-10">
                <p className="text-xl sm:text-2xl font-display font-semibold text-gray-800 leading-relaxed mb-8 italic">
                  &ldquo;{cs.testimonial.quote}&rdquo;
                </p>
                <footer>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                    {cs.testimonial.name.charAt(0)}
                  </div>
                  <cite className="not-italic">
                    <div className="font-semibold text-gray-900">{cs.testimonial.name}</div>
                    <div className="text-sm text-gray-500">{cs.testimonial.title}</div>
                    <div className="text-sm font-semibold text-orange-600 mt-0.5">{cs.testimonial.company}</div>
                  </cite>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      {(prevStudy || nextStudy) && (
        <section className="py-12 bg-gray-50 border-t border-gray-100" aria-label="Case study navigation">
          <div className="section-container">
            <div className="flex flex-col sm:flex-row items-stretch justify-between gap-4">
              {prevStudy ? (
                <Link
                  href={`/case-studies/${prevStudy.slug}`}
                  className="group flex items-center gap-4 glass-card p-5 flex-1 hover:border-orange-200 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-orange-500 transition-colors flex-shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      Previous Case Study
                    </div>
                    <div className="font-semibold text-gray-800 group-hover:text-orange-600 transition-colors text-sm leading-snug line-clamp-2">
                      {prevStudy.title}
                    </div>
                  </div>
                </Link>
              ) : (
                <div className="flex-1" />
              )}

              {nextStudy ? (
                <Link
                  href={`/case-studies/${nextStudy.slug}`}
                  className="group flex items-center gap-4 glass-card p-5 flex-1 text-right justify-end hover:border-orange-200 transition-colors"
                >
                  <div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                      Next Case Study
                    </div>
                    <div className="font-semibold text-gray-800 group-hover:text-orange-600 transition-colors text-sm leading-snug line-clamp-2">
                      {nextStudy.title}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-orange-500 transition-colors flex-shrink-0" />
                </Link>
              ) : (
                <div className="flex-1" />
              )}
            </div>

            <div className="text-center mt-6">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-orange-500 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                View All Case Studies
              </Link>
            </div>
          </div>
        </section>
      )}

      <CTABand
        title="Let's Build Your Success Story"
        subtitle={`See what Abstriq can do for your business. We'd love to understand your challenges and map out a path to results like ${cs.client.name} achieved.`}
        primaryText="Schedule a Free Consultation"
        primaryHref="/contact"
        secondaryText="See All Case Studies"
        secondaryHref="/case-studies"
      />
    </>
  );
}
