'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Clock, User, Calendar, Mail } from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorTitle: string;
  date: string;
  readTime: number;
  tags: string[];
}

export const POSTS: BlogPost[] = [
  {
    slug: 'why-indian-tech-companies-best-choice-us-eu',
    title: 'Why Indian Tech Companies Are the Best Choice for US & EU Businesses in 2025',
    excerpt:
      'The global tech services landscape has shifted dramatically. Here\'s why partnering with an Indian technology firm is now a strategic competitive advantage — not just a cost play.',
    category: 'Industry Insights',
    author: 'Rohan Mehta',
    authorTitle: 'CEO & Co-Founder',
    date: 'March 10, 2026',
    readTime: 6,
    tags: ['Outsourcing', 'India', 'Global Tech', 'Strategy'],
  },
  {
    slug: 'rise-of-agentic-ai-autonomous-agents-transforming-business',
    title: 'The Rise of Agentic AI: How Autonomous Agents Are Transforming Business',
    excerpt:
      'Agentic AI systems that can reason, plan, and act autonomously are no longer science fiction. They\'re being deployed today — and the results are extraordinary.',
    category: 'Artificial Intelligence',
    author: 'Priya Nair',
    authorTitle: 'Head of AI Division',
    date: 'March 5, 2026',
    readTime: 7,
    tags: ['AI', 'LangChain', 'Automation', 'LLM'],
  },
  {
    slug: 'choosing-right-ecommerce-platform-comprehensive-guide',
    title: 'Choosing the Right E-commerce Platform: A Comprehensive Guide',
    excerpt:
      'Shopify, WooCommerce, Magento, headless commerce — how do you choose? A practical breakdown of every major platform with decision-tree guidance.',
    category: 'E-commerce',
    author: 'Arjun Kapoor',
    authorTitle: 'Lead E-commerce Architect',
    date: 'Feb 28, 2026',
    readTime: 8,
    tags: ['Shopify', 'WooCommerce', 'Headless', 'E-commerce'],
  },
  {
    slug: 'industrial-iot-bridging-gap-ot-it',
    title: 'Industrial IoT: Bridging the Gap Between OT and IT',
    excerpt:
      'The OT/IT divide has held manufacturers back for decades. IIoT is finally closing the gap — here\'s how it works and the ROI you can expect.',
    category: 'Industrial Automation',
    author: 'Vikram Singh',
    authorTitle: 'Head of Automation',
    date: 'Feb 20, 2026',
    readTime: 7,
    tags: ['IIoT', 'MQTT', 'OPC-UA', 'Manufacturing'],
  },
  {
    slug: 'custom-crm-vs-salesforce-when-build-vs-buy',
    title: 'Custom CRM vs Salesforce: When to Build vs Buy',
    excerpt:
      'Salesforce is powerful but expensive and complex. Custom CRM is flexible but requires investment. Here\'s the decision framework we use with every client.',
    category: 'CRM & ERP',
    author: 'Sneha Patel',
    authorTitle: 'Head of Consulting',
    date: 'Feb 14, 2026',
    readTime: 6,
    tags: ['Salesforce', 'CRM', 'Build vs Buy', 'Strategy'],
  },
  {
    slug: 'nextjs-vs-react-choosing-right-framework',
    title: 'Next.js vs React: Choosing the Right Framework for Your Project',
    excerpt:
      'React is a library; Next.js is a framework. The distinction matters enormously for SEO, performance, and developer experience. Here\'s when to use each.',
    category: 'Web Development',
    author: 'Aditya Sharma',
    authorTitle: 'Senior Frontend Engineer',
    date: 'Feb 7, 2026',
    readTime: 5,
    tags: ['Next.js', 'React', 'SSR', 'Performance'],
  },
  {
    slug: 'true-cost-digital-transformation-enterprise-guide',
    title: 'The True Cost of Digital Transformation: An Enterprise Guide',
    excerpt:
      'Digital transformation projects routinely go over budget — not because of bad engineering, but because of costs nobody talks about. Here\'s the full picture.',
    category: 'Strategy',
    author: 'Rohan Mehta',
    authorTitle: 'CEO & Co-Founder',
    date: 'Jan 30, 2026',
    readTime: 9,
    tags: ['Digital Transformation', 'Enterprise', 'ROI', 'Strategy'],
  },
  {
    slug: 'ai-revolutionizing-manufacturing-real-world-use-cases',
    title: 'How AI Is Revolutionizing Manufacturing: Real-World Use Cases',
    excerpt:
      'From predictive maintenance to AI-powered quality control, manufacturers deploying artificial intelligence are achieving 25–40% reductions in downtime.',
    category: 'Artificial Intelligence',
    author: 'Vikram Singh',
    authorTitle: 'Head of Automation',
    date: 'Jan 22, 2026',
    readTime: 8,
    tags: ['AI', 'Manufacturing', 'Predictive Maintenance', 'Industry 4.0'],
  },
];

const CATEGORIES = [
  'All',
  'Industry Insights',
  'Artificial Intelligence',
  'E-commerce',
  'Industrial Automation',
  'CRM & ERP',
  'Web Development',
  'Strategy',
];

const CATEGORY_COLORS: Record<string, string> = {
  'Industry Insights': 'from-blue-500 to-indigo-600',
  'Artificial Intelligence': 'from-purple-500 to-violet-600',
  'E-commerce': 'from-green-500 to-emerald-600',
  'Industrial Automation': 'from-slate-500 to-gray-700',
  'CRM & ERP': 'from-cyan-500 to-blue-600',
  'Web Development': 'from-orange-500 to-red-500',
  'Strategy': 'from-amber-500 to-orange-600',
};

export default function BlogClient() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featured = POSTS[0];
  const filteredPosts = POSTS.slice(1).filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <>
      {/* HERO */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 relative overflow-hidden" style={{ background: '#08080F' }}>
        <div className="absolute inset-0 bg-dot-grid opacity-40" />
        <div className="absolute -top-20 -right-20 w-80 h-80 gradient-orb gradient-orb-orange opacity-15" />
        <div className="section-container relative z-10">
          <Breadcrumbs crumbs={[{ name: 'Blog', href: '/blog' }]} />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8 max-w-2xl"
          >
            <div className="section-badge mb-4">Insights &amp; Ideas</div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-100 leading-tight mb-5">
              The <span className="gradient-text">Abstriq</span> Blog
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              Insights on web development, AI, automation, and building global tech products.
              Written by engineers and strategists who do this work every day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FEATURED POST */}
      <section className="section-padding-sm relative overflow-hidden" style={{ background: '#0C0C1A' }}>
        <div className="absolute inset-0 bg-line-grid opacity-30" />
        <div className="section-container relative z-10">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-5">
            Featured Article
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href={`/blog/${featured.slug}`}
              className="glass-card overflow-hidden grid grid-cols-1 lg:grid-cols-2 card-hover block"
            >
              <div
                className={`bg-gradient-to-br ${CATEGORY_COLORS[featured.category] ?? 'from-orange-500 to-red-500'} p-6 sm:p-10 flex flex-col justify-between min-h-40 sm:min-h-48`}
              >
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold w-fit">
                  {featured.category}
                </span>
                <div>
                  <p className="text-white/70 text-sm">Featured</p>
                  <p className="text-white font-display font-black text-xl sm:text-2xl lg:text-3xl leading-tight mt-1">
                    {featured.title}
                  </p>
                </div>
              </div>
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <p className="text-slate-400 leading-relaxed mb-4">{featured.excerpt}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-6">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      {featured.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {featured.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {featured.readTime} min read
                    </span>
                  </div>
                </div>
                <span className="cta-primary w-fit">
                  Read Article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CATEGORY FILTER + POSTS GRID */}
      <section className="section-padding relative overflow-hidden" style={{ background: '#08080F' }}>
        <div className="absolute inset-0 bg-dot-grid opacity-30" />
        <div className="section-container relative z-10">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                    : 'glass-card text-slate-400 hover:text-orange-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredPosts.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="glass-card overflow-hidden card-hover block h-full flex flex-col"
                  >
                    <div
                      className={`h-2 bg-gradient-to-r ${CATEGORY_COLORS[post.category] ?? 'from-orange-500 to-red-500'}`}
                    />
                    <div className="p-6 flex flex-col flex-1">
                      <span className="tech-badge mb-3 w-fit">{post.category}</span>
                      <h3 className="font-display font-bold text-slate-100 text-base leading-snug mb-2 group-hover:text-orange-400 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-2 flex-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-slate-500 border-t border-white/[0.06] pt-4">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {post.author[0]}
                          </div>
                          <span>{post.author}</span>
                          <span>·</span>
                          <span>{post.date}</span>
                        </div>
                        <span className="flex items-center gap-1 text-orange-500 font-semibold">
                          <Clock className="w-3 h-3" />
                          {post.readTime}m
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              No posts found in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section-padding relative overflow-hidden" style={{ background: '#0C0C1A' }}>
        <div className="absolute inset-0 bg-line-grid opacity-30" />
        <div className="absolute top-0 right-0 w-96 h-96 gradient-orb gradient-orb-orange opacity-10" />
        <div className="section-container relative z-10 max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 sm:p-10"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-orange-500/15 to-orange-500/10 flex items-center justify-center mx-auto mb-4 sm:mb-5">
              <Mail className="w-6 h-6 sm:w-7 sm:h-7 text-orange-500" />
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-black text-slate-100 mb-2">
              Stay ahead of the curve
            </h2>
            <p className="text-slate-400 mb-7">
              Get monthly insights on technology, delivered to your inbox. No spam, just
              signal — unsubscribe any time.
            </p>

            {subscribed ? (
              <div className="flex flex-col items-center gap-2 py-4">
                <div className="w-12 h-12 rounded-full bg-green-500/15 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-green-400 font-semibold">You&rsquo;re subscribed!</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field flex-1"
                  required
                />
                <button type="submit" className="cta-primary whitespace-nowrap">
                  Subscribe
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
