'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  ShoppingCart, Globe, Smartphone, Zap, Shield, TrendingUp, Search,
  ChevronDown, CheckCircle2, ArrowRight, CreditCard, Package, Star,
  BarChart3, Layers, Code2, Database, Brain, Factory, Users,
  Percent, MousePointer, MessageSquare,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CTABand from '@/components/sections/CTABand';

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass-card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left"
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-slate-100 pr-4 text-sm sm:text-base">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-300 ${open ? 'rotate-180 text-orange-500' : ''}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-white/[0.06]">
              <p className="text-slate-400 text-sm leading-relaxed pt-3">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const stats = [
  { value: '$6.3T', label: 'Global e-commerce market size by 2026' },
  { value: '21.8%', label: 'Of all retail sales now happen online' },
  { value: '2.64B', label: 'Digital buyers worldwide and growing' },
  { value: '70%', label: 'Average cart abandonment rate — fixable with CRO' },
];

const subServices = [
  {
    icon: Code2,
    title: 'Custom E-commerce Platform',
    desc: 'Fully bespoke storefronts built for unique business models that off-the-shelf platforms cannot accommodate.',
    features: ['Multi-vendor marketplace', 'Custom pricing rules engine', 'ERP / WMS integration'],
  },
  {
    icon: ShoppingCart,
    title: 'Shopify Development',
    desc: 'Theme development, custom Shopify apps, Shopify Plus enterprise, and headless Hydrogen storefronts.',
    features: ['Liquid / Hydrogen themes', 'Custom Shopify apps', 'B2B and wholesale portals'],
  },
  {
    icon: Globe,
    title: 'WooCommerce Development',
    desc: 'WordPress-based stores with custom plugins, performance optimisation, and scale-ready hosting.',
    features: ['Custom WooCommerce plugins', 'Subscriptions & memberships', 'Multi-currency support'],
  },
  {
    icon: Layers,
    title: 'Magento / Adobe Commerce',
    desc: 'Enterprise-grade Magento 2 and Adobe Commerce implementations for large catalogues and complex workflows.',
    features: ['Magento 2 module dev', 'Adobe Commerce Cloud', 'B2B quote & approval flows'],
  },
  {
    icon: Database,
    title: 'Headless Commerce',
    desc: 'Decoupled storefronts using Medusa.js, Saleor, or Commercetools for maximum flexibility and performance.',
    features: ['Medusa.js & Saleor', 'Next.js storefront layer', 'Composable commerce stack'],
  },
  {
    icon: CreditCard,
    title: 'Payment Gateway Integration',
    desc: 'Seamless payment experiences with global and local payment methods, fraud prevention, and 3DS2 compliance.',
    features: ['Stripe, Razorpay, PayPal', 'BNPL (Klarna, Afterpay)', '3D Secure & PCI DSS'],
  },
  {
    icon: Smartphone,
    title: 'E-commerce Mobile Apps',
    desc: 'Native and cross-platform shopping apps with deep linking, push notifications, and Apple/Google Pay.',
    features: ['React Native / Flutter', 'Cart persistence across devices', 'Push notification campaigns'],
  },
  {
    icon: Search,
    title: 'E-commerce SEO & CRO',
    desc: 'Technical SEO audits, structured data for products, and conversion rate optimisation that lifts revenue.',
    features: ['Product schema markup', 'Core Web Vitals optimisation', 'A/B testing & heatmaps'],
  },
];

const b2bVsB2c = {
  b2b: {
    label: 'B2B Commerce',
    points: [
      'Account-based pricing & custom catalogues',
      'Quote request & approval workflows',
      'Net 30/60 terms & invoice generation',
      'Multi-buyer company accounts',
      'Volume discount rules & tiers',
      'Purchase order & ERP integration',
      'Restricted product visibility per account',
      'Sales rep order entry portal',
    ],
  },
  b2c: {
    label: 'B2C Commerce',
    points: [
      'Frictionless guest checkout',
      'Wishlist, reviews & social sharing',
      'Loyalty & rewards programme',
      'Personalised product recommendations',
      'Flash sales & countdown timers',
      'Abandoned cart email recovery',
      'One-click upsell & cross-sell',
      'Mobile-first shopping experience',
    ],
  },
};

const techStack = [
  {
    label: 'Platforms',
    icon: ShoppingCart,
    items: ['Shopify / Hydrogen', 'WooCommerce', 'Magento 2', 'Medusa.js', 'Saleor', 'Commercetools'],
  },
  {
    label: 'Payments',
    icon: CreditCard,
    items: ['Stripe', 'Razorpay', 'PayPal', 'Klarna', 'Afterpay', 'CCAvenue'],
  },
  {
    label: 'Search',
    icon: Search,
    items: ['Algolia', 'Elasticsearch', 'Typesense', 'Shopify Search API'],
  },
  {
    label: 'Marketing & Email',
    icon: MessageSquare,
    items: ['Klaviyo', 'Mailchimp', 'Brevo', 'Customer.io', 'Omnisend'],
  },
  {
    label: 'Analytics',
    icon: BarChart3,
    items: ['Google Analytics 4', 'Mixpanel', 'Hotjar', 'Lucky Orange', 'Triple Whale'],
  },
  {
    label: 'Shipping & Fulfilment',
    icon: Package,
    items: ['ShipStation', 'EasyPost', 'Shiprocket', 'Shippo', 'ShipBob'],
  },
];

const croStrategies = [
  {
    icon: Zap,
    title: 'Speed Optimisation',
    desc: 'Sub-1-second storefront loads via image lazy loading, script deferral, CDN edge caching, and critical CSS inlining — every 100ms faster means 1% more conversions.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First UX',
    desc: 'Over 65% of e-commerce traffic is mobile. We design thumb-friendly navigation, sticky ATCs, native payment sheets (Apple Pay / Google Pay), and zero-interruption checkout flows.',
  },
  {
    icon: Star,
    title: 'Social Proof Integration',
    desc: 'Product reviews (Yotpo, Stamped, Judge.me), UGC galleries, trust badges, real-time purchase notifications, and scarcity indicators built into the product page template.',
  },
  {
    icon: MousePointer,
    title: 'Streamlined Checkout',
    desc: 'One-page checkout, address autocomplete, saved payment methods, express checkout buttons, and progress indicators that cut form abandonment by up to 30%.',
  },
  {
    icon: Percent,
    title: 'Smart Personalisation',
    desc: 'AI-driven product recommendations (similar items, frequently bought together, recently viewed), personalised homepage banners, and dynamic discount rules based on purchase history.',
  },
];

const faqs = [
  {
    q: 'Which e-commerce platform should I choose?',
    a: "Shopify is the best default for most D2C brands — fast to launch, well-supported, and highly extensible. WooCommerce suits businesses already invested in WordPress or those needing specific plugins. Magento/Adobe Commerce fits large enterprises with complex catalogues. Headless commerce (Medusa.js, Saleor) is ideal when you need maximum flexibility or are building a multi-channel commerce infrastructure.",
  },
  {
    q: 'How much does an e-commerce website cost?',
    a: "A Shopify theme customisation project starts from $8,000–$25,000. A fully custom Shopify Plus build ranges from $30,000–$100,000. Enterprise Magento implementations typically start at $80,000. Headless commerce projects range from $60,000–$200,000+ depending on platform, integrations, and number of regions/currencies.",
  },
  {
    q: 'How do you optimise conversion rates?',
    a: 'Our CRO process starts with analytics and heatmap audits to identify the highest-impact drop-off points. We then implement A/B tests targeting page speed, checkout flow, product photography, social proof placement, and mobile UX. Typical clients see a 15–40% lift in conversion rate within the first 90 days of a CRO engagement.',
  },
  {
    q: 'Can you migrate our existing store to a new platform?',
    a: 'Yes. Platform migrations are a significant part of our practice. We handle product data, order history, customer accounts, SEO redirects, and payment credentials migration. We use LitExtension, Cart2Cart, or custom ETL scripts depending on source and destination platforms, and always run parallel environments before DNS cutover.',
  },
  {
    q: 'Do you integrate with ERP and inventory management systems?',
    a: 'Absolutely. We have built integrations with SAP Business One, Microsoft Dynamics 365, Odoo, QuickBooks, NetSuite, Fishbowl, and dozens of other ERP and WMS systems. Integrations use direct API connectors, middleware platforms (Celigo, Boomi), or custom sync services depending on complexity.',
  },
  {
    q: 'How do you handle international and multi-currency stores?',
    a: "We implement multi-currency pricing with real-time FX updates, geo-detected language switching, VAT/GST-compliant tax calculation, international shipping rules, and platform-specific localisation (Shopify Markets, Magento Multi-Store). We've shipped stores supporting 20+ currencies and 10+ languages.",
  },
  {
    q: 'What payment methods can you integrate?',
    a: 'We integrate all major global gateways (Stripe, PayPal, Braintree) and regional options for India (Razorpay, CCAvenue, PayU), Europe (Mollie, Adyen), and Southeast Asia (2C2P, OmniPay). We also support BNPL options (Klarna, Afterpay, LazyPay), UPI, and digital wallets across all major platforms.',
  },
  {
    q: 'How do you ensure our store is secure and PCI compliant?',
    a: "We never store card data on our servers — all payment processing is offloaded to certified payment gateways. We implement HTTPS everywhere, CSP headers, bot protection (Cloudflare), form abuse prevention, and regular dependency audits. For self-hosted stores, we advise on PCI DSS SAQ requirements and can assist with QSA audits.",
  },
  {
    q: 'What is headless commerce and when does it make sense?',
    a: "Headless commerce decouples the frontend (what customers see) from the backend commerce engine (inventory, pricing, checkout). This lets you build highly customised, fast storefronts using Next.js while keeping proven commerce logic in the backend. It makes sense when you need to deliver the same commerce experience across web, mobile app, and in-store kiosk — or when your performance and design requirements exceed what templated platforms allow.",
  },
  {
    q: 'Do you provide post-launch support and maintenance?',
    a: "Yes. We offer maintenance plans covering platform version upgrades (major Shopify / Magento releases), security patches, payment gateway updates, performance monitoring, and monthly CRO sprints. Most clients retain us on an ongoing basis to continuously improve conversion metrics and add new features.",
  },
];

const relatedServices = [
  { name: 'Web Development', slug: 'web-development', icon: Globe, desc: 'Full-stack web apps & marketing sites' },
  { name: 'App Development', slug: 'app-development', icon: Smartphone, desc: 'iOS, Android & cross-platform' },
  { name: 'Agentic AI', slug: 'agentic-ai-solutions', icon: Brain, desc: 'AI personalisation & automation' },
  { name: 'Industrial Automation', slug: 'industrial-automation', icon: Factory, desc: 'PLC, SCADA, IoT & Industry 4.0' },
  { name: 'CRM & ERP', slug: 'crm-erp-development', icon: BarChart3, desc: 'Salesforce, Odoo & custom systems' },
];

export default function EcommerceDevelopmentPage() {
  const subRef = useRef<HTMLElement>(null);
  const compareRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLElement>(null);
  const croRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const relatedRef = useRef<HTMLElement>(null);

  const subInView = useInView(subRef, { once: true, margin: '-80px' });
  const compareInView = useInView(compareRef, { once: true, margin: '-80px' });
  const stackInView = useInView(stackRef, { once: true, margin: '-80px' });
  const croInView = useInView(croRef, { once: true, margin: '-80px' });
  const faqInView = useInView(faqRef, { once: true, margin: '-80px' });
  const relatedInView = useInView(relatedRef, { once: true, margin: '-80px' });

  return (
    <main>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
        style={{ background: 'linear-gradient(135deg, #08080F 0%, #0C0C1A 50%, #08080F 100%)' }}
      >
        <div className="absolute inset-0 bg-dot-grid opacity-50" />
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-pink-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

        <div className="section-container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-8">
            <Breadcrumbs crumbs={[{ name: 'Services', href: '/services' }, { name: 'E-commerce Development', href: '/services/ecommerce-development' }]} />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <span className="section-badge mb-5"><ShoppingCart className="w-4 h-4" /> E-commerce Development Services</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-100 mb-5 leading-tight">
                Stores Built to{' '}<span className="gradient-text">Convert &amp; Scale</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-slate-400 mb-8 leading-relaxed">
                Custom e-commerce development on Shopify, WooCommerce, Magento, and headless commerce platforms —
                engineered for speed, conversion, and seamless operations across every channel and currency.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/contact" className="cta-primary">Launch Your Store <ArrowRight className="w-4 h-4" /></Link>
                <Link href="/case-studies" className="cta-secondary">View Case Studies <ArrowRight className="w-4 h-4" /></Link>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
                className="flex flex-wrap gap-8 pt-6 border-t border-white/[0.06]">
                {[{ value: '3.4%', label: 'Avg Conv Rate Achieved' }, { value: '68k', label: 'Concurrent Users Peak' }, { value: '0', label: 'Downtime on Sale Day' }, { value: '100+', label: 'Stores Launched' }].map((m) => (
                  <div key={m.label}>
                    <div className="text-2xl font-display font-black gradient-text">{m.value}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
              className="relative hidden lg:flex items-center justify-center h-72">
              <div className="absolute inset-0 border-2 border-dashed border-pink-500/20 rounded-full scale-90 opacity-70" />
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-32 h-32 rounded-3xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center shadow-2xl shadow-pink-500/20 z-10">
                <ShoppingCart className="w-16 h-16 text-white" />
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
                className="absolute top-0 right-8 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">3.4%</div>
                <div className="text-xs text-slate-500 font-medium">Conv Rate</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute top-4 left-0 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">68k</div>
                <div className="text-xs text-slate-500 font-medium">Concurrent</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
                className="absolute bottom-4 right-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">100+</div>
                <div className="text-xs text-slate-500 font-medium">Stores Live</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute bottom-8 left-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">0</div>
                <div className="text-xs text-slate-500 font-medium">Downtime</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CLIENT OUTCOMES ── */}
      <section className="py-10 bg-gradient-to-r from-pink-600 via-rose-600 to-pink-700">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-white text-center">
            {[
              { value: '3.4%', label: 'Conversion Rate', sub: 'up from 1.9% (Meridian Commerce)' },
              { value: '68k', label: 'Concurrent Users', sub: 'peak load, zero downtime (ShopMart)' },
              { value: '60 days', label: 'To Conversion Lift', sub: 'post-launch measurement window' },
              { value: '100+', label: 'Stores Launched', sub: 'across Shopify, WooCommerce, custom' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl sm:text-4xl font-display font-black mb-1">{s.value}</div>
                <div className="text-sm font-semibold text-pink-100 mb-0.5">{s.label}</div>
                <div className="text-xs text-pink-200/70">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUB-SERVICES ── */}
      <section ref={subRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={subInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Layers className="w-4 h-4" /> Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Complete E-commerce Expertise
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              From initial platform selection to post-launch CRO — we own the full e-commerce lifecycle.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {subServices.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={subInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="glass-card card-hover gradient-border-animated p-6"
              >
                <div className="service-icon mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-slate-100 mb-2 text-sm sm:text-base">{item.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-4">{item.desc}</p>
                <ul className="space-y-1">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── B2B vs B2C ── */}
      <section ref={compareRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={compareInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Users className="w-4 h-4" /> B2B vs B2C
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Built for Your Commerce Model
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              B2B and B2C commerce have fundamentally different requirements. We specialise in both.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[b2bVsB2c.b2b, b2bVsB2c.b2c].map((model, i) => (
              <motion.div
                key={model.label}
                initial={{ opacity: 0, y: 30 }}
                animate={compareInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="glass-card p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="service-icon">
                    {i === 0 ? <BarChart3 className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
                  </div>
                  <h3 className="text-xl font-display font-black text-slate-100">{model.label}</h3>
                </div>
                <ul className="space-y-3">
                  {model.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section ref={stackRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={stackInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Code2 className="w-4 h-4" /> Commerce Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Best-in-Class Commerce Toolchain
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((group, i) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 30 }}
                animate={stackInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="service-icon">
                    <group.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-slate-100">{group.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="tech-badge text-xs">{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CRO ── */}
      <section ref={croRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={croInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <TrendingUp className="w-4 h-4" /> Conversion Optimisation
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Engineering Revenue — Not Just Traffic
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Traffic is only the beginning. These five strategies consistently lift conversion rates by 15–40% within
              the first 90 days.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {croStrategies.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={croInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card card-hover p-6"
              >
                <div className="service-icon mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-slate-100 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section ref={faqRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <ShoppingCart className="w-4 h-4" /> FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={faqInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <FAQItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELATED SERVICES ── */}
      <section ref={relatedRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={relatedInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-100 mb-3">Related Services</h2>
            <p className="text-slate-500">Explore more of what Abstriq offers</p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4">
            {relatedServices.map((svc, i) => (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={relatedInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link href={`/services/${svc.slug}`} className="glass-card card-hover flex items-center gap-3 px-5 py-4 min-w-[200px]">
                  <div className="service-icon w-10 h-10">
                    <svc.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-slate-100 text-sm">{svc.name}</div>
                    <div className="text-xs text-slate-500">{svc.desc}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Launch Your High-Converting Store"
        subtitle="Whether you're starting from scratch or migrating from a legacy platform — we engineer e-commerce experiences that sell."
        primaryText="Start Your E-commerce Project"
        primaryHref="/contact"
        secondaryText="View E-commerce Case Studies"
        secondaryHref="/case-studies"
      />
    </main>
  );
}
