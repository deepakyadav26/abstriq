import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import ServicesOverview from '@/components/sections/ServicesOverview';
import WhyAbstriq from '@/components/sections/WhyAbstriq';
import StatsCounter from '@/components/sections/StatsCounter';
import IndustriesSection from '@/components/sections/IndustriesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CTABand from '@/components/sections/CTABand';
import JsonLd from '@/components/seo/JsonLd';
import { COMPANY } from '@/lib/constants';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: `${COMPANY.name} — Engineering Digital Excellence From India to the World`,
  description: "Abstriq is India's premier technology services company. We build web apps, mobile apps, AI solutions, and industrial automation for US, EU, and Indian enterprises.",
  alternates: { canonical: COMPANY.siteUrl },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY.name,
  url: COMPANY.siteUrl,
  logo: `${COMPANY.siteUrl}/images/logo.svg`,
  description: COMPANY.description,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.address.line1,
    addressLocality: 'Gurugram',
    addressRegion: 'Haryana',
    postalCode: '122002',
    addressCountry: 'IN',
  },
  sameAs: Object.values(COMPANY.social),
  foundingDate: COMPANY.founded,
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: COMPANY.name,
  url: COMPANY.siteUrl,
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${COMPANY.siteUrl}/blog?q={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
};

const BLOG_PREVIEWS = [
  {
    slug: 'why-indian-tech-companies-best-choice-us-eu',
    category: 'Industry Insights',
    title: 'Why Indian Tech Companies Are the Best Choice for US & EU Businesses in 2025',
    excerpt: "The global tech services landscape has shifted dramatically. Here's why partnering with an Indian technology firm is now a strategic competitive advantage.",
    readTime: 6,
  },
  {
    slug: 'rise-of-agentic-ai-autonomous-agents-transforming-business',
    category: 'Artificial Intelligence',
    title: 'The Rise of Agentic AI: How Autonomous Agents Are Transforming Business',
    excerpt: "Agentic AI systems that can reason, plan, and act autonomously are no longer science fiction. They're being deployed today — and the results are extraordinary.",
    readTime: 7,
  },
  {
    slug: 'choosing-right-ecommerce-platform-comprehensive-guide',
    category: 'E-commerce',
    title: 'Choosing the Right E-commerce Platform: A Comprehensive Guide',
    excerpt: 'Shopify, WooCommerce, Magento, headless commerce — how do you choose? A practical breakdown of every major platform with use-case guidance.',
    readTime: 8,
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />

      <HeroSection />
      <ServicesOverview />
      <WhyAbstriq />
      <StatsCounter />
      <IndustriesSection />
      <ProcessSection />
      <TestimonialsSection />

      {/* Blog Preview Section */}
      <section
        className="section-padding relative overflow-hidden"
        style={{ background: '#0C0C1A' }}
        aria-labelledby="blog-preview-heading"
      >
        <div className="absolute inset-0 bg-dot-grid opacity-40" />
        <div className="section-container relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="section-badge mb-3">Latest Insights</div>
              <h2 id="blog-preview-heading" className="text-3xl sm:text-4xl font-display font-black text-slate-100">
                From the <span className="gradient-text">Abstriq Blog</span>
              </h2>
            </div>
            <Link href="/blog" className="cta-secondary whitespace-nowrap self-start sm:self-auto">
              All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_PREVIEWS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="glass-card overflow-hidden group card-hover block"
              >
                <div className="aspect-video bg-gradient-to-br from-orange-500/15 to-orange-600/8 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                      <span className="text-orange-400 font-bold text-xl">A</span>
                    </div>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="tech-badge">{post.category}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-slate-200 text-base mb-2 leading-snug group-hover:text-orange-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-500 mb-3 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>{post.readTime} min read</span>
                    <span className="text-orange-400 font-semibold flex items-center gap-1">
                      Read More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
