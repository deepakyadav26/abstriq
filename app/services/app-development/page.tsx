'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Smartphone, Apple, Layers, Zap, Shield, Star, Code2, Globe,
  ChevronDown, CheckCircle2, ArrowRight, Watch, Wifi, RefreshCw,
  Bell, Fingerprint, Cloud, GitBranch, TestTube, Brain, Factory,
  ShoppingCart, BarChart3,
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

const subServices = [
  {
    icon: Apple,
    title: 'iOS App Development',
    desc: 'Native iPhone and iPad apps built with Swift and SwiftUI, following Apple HIG for a premium feel.',
    features: ['SwiftUI & UIKit', 'App Store optimisation', 'In-app purchases & StoreKit'],
  },
  {
    icon: Smartphone,
    title: 'Android App Development',
    desc: 'Modern Android apps using Kotlin and Jetpack Compose, targeting the full device ecosystem.',
    features: ['Jetpack Compose UI', 'Material Design 3', 'Google Play distribution'],
  },
  {
    icon: Layers,
    title: 'Cross-Platform (React Native & Flutter)',
    desc: 'Single codebase for iOS and Android with near-native performance and shared business logic.',
    features: ['React Native / Expo', 'Flutter 3 + Dart', 'Code sharing up to 90%'],
  },
  {
    icon: Globe,
    title: 'Enterprise Mobile Solutions',
    desc: 'Secure, scalable apps for internal workforce management, field operations, and B2B clients.',
    features: ['MDM / MAM integration', 'SSO & enterprise auth', 'Offline data sync'],
  },
  {
    icon: RefreshCw,
    title: 'App Modernisation & Migration',
    desc: 'Rewrite legacy apps in modern frameworks without losing existing user base or data.',
    features: ['Phased migration strategy', 'Feature parity audits', 'Zero-loss data migration'],
  },
  {
    icon: Watch,
    title: 'Wearable & IoT App Development',
    desc: 'Companion apps for Apple Watch, Android Wear, and connected IoT device ecosystems.',
    features: ['WatchKit / Wear OS', 'BLE & BT Classic', 'IoT sensor dashboards'],
  },
  {
    icon: Code2,
    title: 'App UI/UX Design',
    desc: 'Platform-native design language with custom components that delight users on every interaction.',
    features: ['Figma prototyping', 'Platform HIG compliance', 'Accessibility-first'],
  },
  {
    icon: Shield,
    title: 'App Maintenance & Support',
    desc: 'Post-launch monitoring, OS version compatibility updates, crash fixing, and feature iterations.',
    features: ['Crashlytics monitoring', 'Monthly OS updates', 'Priority bug-fix SLA'],
  },
];

const techStack = [
  {
    label: 'iOS',
    icon: Apple,
    items: ['Swift 5.9', 'SwiftUI', 'UIKit', 'Xcode 15', 'Instruments', 'TestFlight'],
  },
  {
    label: 'Android',
    icon: Smartphone,
    items: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'Room DB', 'Android Studio'],
  },
  {
    label: 'Cross-Platform',
    icon: Layers,
    items: ['React Native', 'Expo', 'Flutter 3', 'Dart', 'Capacitor'],
  },
  {
    label: 'Backend & BaaS',
    icon: Cloud,
    items: ['Firebase', 'Supabase', 'AWS Amplify', 'Node.js', 'GraphQL'],
  },
  {
    label: 'State Management',
    icon: Zap,
    items: ['Redux Toolkit', 'Zustand', 'MobX', 'Riverpod', 'TanStack Query'],
  },
  {
    label: 'CI/CD & Testing',
    icon: GitBranch,
    items: ['Fastlane', 'Bitrise', 'GitHub Actions', 'Detox', 'Appium', 'XCTest'],
  },
];

const processSteps = [
  {
    num: '01',
    title: 'Discovery & Platform Strategy',
    detail:
      'We assess whether your use case calls for native, cross-platform, or a hybrid approach — balancing budget, performance requirements, and time-to-market. We document user personas, core journeys, and offline requirements before any design or code begins.',
  },
  {
    num: '02',
    title: 'UX Research & Prototype',
    detail:
      'Interactive Figma prototypes are tested with real users via moderated sessions. We iterate on navigation patterns, gesture interactions, and onboarding flows until task completion rates hit our target thresholds before moving to production code.',
  },
  {
    num: '03',
    title: 'UI Design & Component Library',
    detail:
      'Platform-specific design systems are created in Figma with auto-layout components, dark mode variants, and dynamic type support. Every screen includes annotated specs for developers covering spacing, animation curves, and accessibility requirements.',
  },
  {
    num: '04',
    title: 'Agile Development',
    detail:
      'Two-week sprints deliver testable builds to TestFlight and Google Play internal tracks. Daily standups keep remote collaboration tight. Our engineers write unit tests alongside features, maintaining a minimum 70% code coverage threshold throughout.',
  },
  {
    num: '05',
    title: 'QA & Device Testing',
    detail:
      'We test on a physical device matrix covering the top 12 iOS and Android devices by market share, plus emulators for edge cases. Automated Detox and Appium suites run on every PR. Accessibility audits using VoiceOver and TalkBack are completed before each release.',
  },
  {
    num: '06',
    title: 'Store Submission & Launch Support',
    detail:
      'We prepare all App Store and Google Play assets — screenshots, app preview videos, metadata localisation, privacy nutrition labels, and review guideline compliance checks. Post-launch, we monitor crash rates via Crashlytics and respond to user reviews.',
  },
];

const qualityStandards = [
  { icon: Star, title: '4.5+ App Store Rating', desc: 'Polished UX and proactive review management drive consistently high ratings.' },
  { icon: Zap, title: '<2 s Cold Start', desc: 'Optimised app initialisation and lazy-loaded modules keep launch times minimal.' },
  { icon: Shield, title: '99.9% Crash-Free Sessions', desc: 'Rigorous testing and production monitoring via Crashlytics target near-zero crashes.' },
  { icon: Wifi, title: 'Offline Capability', desc: 'Local-first architecture with conflict-free sync lets users work without a connection.' },
  { icon: Fingerprint, title: 'Biometric Auth Support', desc: 'Face ID, Touch ID, and Android biometrics integrated via platform-native APIs.' },
  { icon: Bell, title: 'Push Notifications', desc: 'FCM and APNs integration with deep link routing and notification analytics.' },
];

const faqs = [
  {
    q: 'Should I build native or cross-platform?',
    a: 'Cross-platform (React Native or Flutter) is the right choice for most startups and mid-market products — it cuts development cost by 30–40% with minimal performance trade-offs. Native is recommended when you need maximum platform integration (e.g., ARKit, HealthKit, background audio processing) or have a large existing codebase to extend.',
  },
  {
    q: 'How long does mobile app development take?',
    a: 'An MVP mobile app typically takes 10–16 weeks from signed-off designs to App Store submission. Full-featured consumer apps can range from 20–36 weeks. We provide a phased delivery plan so you can launch a lean version early and iterate based on real user feedback.',
  },
  {
    q: 'Do you publish to both the App Store and Google Play?',
    a: "Yes. Our process includes preparing all required assets, metadata, screenshots, app preview videos, and privacy disclosures for both stores. We also handle the review process and respond to any reviewer queries to minimise back-and-forth delays.",
  },
  {
    q: 'How do you handle app updates and OS compatibility?',
    a: 'We offer monthly maintenance retainers that include OS compatibility testing with every major iOS and Android release, dependency updates, and security patches. You can also opt for an annual update-only plan if your feature roadmap is stable.',
  },
  {
    q: 'Can you rebuild an existing app that is outdated?',
    a: 'Yes — app modernisation is a significant part of our practice. We start with a technical audit and then plan a phased rewrite that keeps the current app live while the new version is built alongside it, ensuring zero user disruption during the transition.',
  },
  {
    q: 'What analytics and tracking do you integrate?',
    a: 'We integrate Mixpanel, Amplitude, or Firebase Analytics for behavioural analytics, Crashlytics for crash reporting, and AppsFlyer or Adjust for attribution tracking. All integrations are built with privacy compliance (GDPR, DPDP Act) in mind from the outset.',
  },
  {
    q: 'Do you build apps that work offline?',
    a: 'Yes. We design local-first data architectures using SQLite (via Realm or Room), with background sync engines that handle conflict resolution when connectivity is restored. This is critical for field-service, logistics, and healthcare use cases.',
  },
  {
    q: 'How do you secure sensitive data in the app?',
    a: 'We use platform-native secure storage (Keychain on iOS, Keystore on Android), implement certificate pinning for API communication, obfuscate the release build, and conduct a security review against OWASP MASVS before every release.',
  },
  {
    q: 'Can you integrate with our existing backend / API?',
    a: 'Absolutely. We have integrated with hundreds of third-party APIs, legacy SOAP services, GraphQL endpoints, and custom REST APIs. We will review your API documentation during scoping and flag any integration risks upfront.',
  },
  {
    q: 'What is your process for App Store rejection?',
    a: 'App Store rejections are rare in our experience (<5% of submissions) because we conduct a pre-submission compliance review. If a rejection does occur, we respond within 24 hours, address the reviewer feedback, and resubmit — at no additional charge.',
  },
];

const relatedServices = [
  { name: 'Web Development', slug: 'web-development', icon: Globe, desc: 'Full-stack web apps & marketing sites' },
  { name: 'Agentic AI', slug: 'agentic-ai-solutions', icon: Brain, desc: 'LLM agents, RAG systems & AI automation' },
  { name: 'Industrial Automation', slug: 'industrial-automation', icon: Factory, desc: 'PLC, SCADA, IoT & Industry 4.0' },
  { name: 'E-commerce', slug: 'ecommerce-development', icon: ShoppingCart, desc: 'Shopify, headless commerce & CRO' },
  { name: 'CRM & ERP', slug: 'crm-erp-development', icon: BarChart3, desc: 'Salesforce, Odoo & custom systems' },
];

export default function AppDevelopmentPage() {
  const overviewRef = useRef<HTMLElement>(null);
  const subRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const qualityRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const relatedRef = useRef<HTMLElement>(null);

  const overviewInView = useInView(overviewRef, { once: true, margin: '-80px' });
  const subInView = useInView(subRef, { once: true, margin: '-80px' });
  const stackInView = useInView(stackRef, { once: true, margin: '-80px' });
  const processInView = useInView(processRef, { once: true, margin: '-80px' });
  const qualityInView = useInView(qualityRef, { once: true, margin: '-80px' });
  const faqInView = useInView(faqRef, { once: true, margin: '-80px' });
  const relatedInView = useInView(relatedRef, { once: true, margin: '-80px' });

  const [openStep, setOpenStep] = useState<number | null>(0);

  return (
    <main>
      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
        style={{ background: 'linear-gradient(135deg, #08080F 0%, #0C0C1A 50%, #08080F 100%)' }}
      >
        <div className="absolute inset-0 bg-dot-grid opacity-50" />
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-green-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

        <div className="section-container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-8">
            <Breadcrumbs crumbs={[{ name: 'Services', href: '/services' }, { name: 'App Development', href: '/services/app-development' }]} />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <span className="section-badge mb-5"><Smartphone className="w-4 h-4" /> App Development Services</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-100 mb-5 leading-tight">
                Mobile Apps{' '}<span className="gradient-text">Users Love</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-slate-400 mb-8 leading-relaxed">
                Native iOS, Android, and cross-platform apps engineered for performance, security, and delight — from
                consumer startups launching their first product to enterprises modernising legacy mobile estates.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="/contact" className="cta-primary">Let&apos;s Build Your App <ArrowRight className="w-4 h-4" /></Link>
                <Link href="/case-studies" className="cta-secondary">View Case Studies <ArrowRight className="w-4 h-4" /></Link>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }}
                className="flex flex-wrap gap-8 pt-6 border-t border-white/[0.06]">
                {[{ value: '150+', label: 'Apps Delivered' }, { value: '4.8★', label: 'Avg Store Rating' }, { value: 'iOS+Android', label: 'Native Platforms' }, { value: '60 days', label: 'Fastest Launch' }].map((m) => (
                  <div key={m.label}>
                    <div className="text-2xl font-display font-black gradient-text">{m.value}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{m.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
              className="relative hidden lg:flex items-center justify-center h-72">
              <div className="absolute inset-0 border-2 border-dashed border-green-500/20 rounded-full scale-90 opacity-70" />
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-32 h-32 rounded-3xl bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center shadow-2xl shadow-green-500/20 z-10">
                <Smartphone className="w-16 h-16 text-white" />
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
                className="absolute top-0 right-8 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">150+</div>
                <div className="text-xs text-slate-500 font-medium">Apps Built</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute top-4 left-0 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">4.8★</div>
                <div className="text-xs text-slate-500 font-medium">Avg Rating</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
                className="absolute bottom-4 right-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">iOS+And</div>
                <div className="text-xs text-slate-500 font-medium">Platforms</div>
              </motion.div>
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute bottom-8 left-4 glass-card px-4 py-3 text-center shadow-lg">
                <div className="text-xl font-black gradient-text">60d</div>
                <div className="text-xs text-slate-500 font-medium">Fastest MVP</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CLIENT OUTCOMES ── */}
      <section className="py-10 bg-gradient-to-r from-green-600 via-green-700 to-teal-700">
        <div className="section-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-white text-center">
            {[
              { value: '4.8★', label: 'CarePoint Health App', sub: 'on App Store & Play Store' },
              { value: '41%', label: 'Higher Completion Rates', sub: 'AI-powered loan app' },
              { value: '60%', label: 'Fewer Support Tickets', sub: 'post-app launch average' },
              { value: '8k', label: 'Concurrent Learners', sub: 'education platform delivered' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl sm:text-4xl font-display font-black mb-1">{s.value}</div>
                <div className="text-sm font-semibold text-green-100 mb-0.5">{s.label}</div>
                <div className="text-xs text-green-200/70">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section ref={overviewRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={overviewInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="section-badge mb-4">
                <Smartphone className="w-4 h-4" /> Our Approach
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-6">
                Cross-Platform Depth, Native Quality
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  We build mobile apps that feel native on every platform. Whether we use React Native, Flutter, or
                  platform-native Swift and Kotlin, the bar is the same: 60 fps animations, responsive touch feedback,
                  and seamless hardware integration that makes users forget they&apos;re using software.
                </p>
                <p>
                  Our cross-platform practice is built on years of production React Native and Flutter engineering.
                  We share business logic, state management, and API layers across platforms while writing
                  platform-specific UI where it matters — resulting in apps indistinguishable from native code.
                </p>
                <p>
                  Enterprise mobile is a distinct discipline. We implement MDM compatibility, enterprise SSO, offline
                  data synchronisation with conflict resolution, and role-based access — the features that separate a
                  consumer app from a production enterprise tool.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={overviewInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <h3 className="text-lg font-display font-bold text-slate-200 mb-5">Our Mobile Stack</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Swift', 'SwiftUI', 'Kotlin', 'Jetpack Compose', 'React Native', 'Flutter',
                  'Expo', 'Firebase', 'Supabase', 'Redux', 'Riverpod', 'Fastlane',
                  'Detox', 'TestFlight', 'Crashlytics', 'Mixpanel',
                ].map((tech) => (
                  <span key={tech} className="tech-badge">{tech}</span>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: 'Apps Shipped', value: '120+' },
                  { label: 'Avg App Store Rating', value: '4.7★' },
                  { label: 'Crash-Free Rate', value: '99.8%' },
                  { label: 'Countries Deployed', value: '28' },
                ].map((stat) => (
                  <div key={stat.label} className="glass-card p-4 text-center">
                    <div className="text-2xl font-display font-black gradient-text">{stat.value}</div>
                    <div className="text-xs text-slate-500 mt-1 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SUB-SERVICES ── */}
      <section ref={subRef} className="section-padding" style={{ background: '#0C0C1A' }}>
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
              End-to-End Mobile Expertise
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              From greenfield iOS apps to complex enterprise mobility suites, we cover every facet of mobile engineering.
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
              <Code2 className="w-4 h-4" /> Technology Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Modern, Production-Proven Tools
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

      {/* ── PROCESS ── */}
      <section ref={processRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Zap className="w-4 h-4" /> Our Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              From Idea to App Store
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-3">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenStep(openStep === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                  aria-expanded={openStep === i}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-display font-black gradient-text">{step.num}</span>
                    <span className="font-display font-bold text-slate-100">{step.title}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-300 ${openStep === i ? 'rotate-180 text-orange-500' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {openStep === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 border-t border-white/[0.06]">
                        <p className="text-slate-400 text-sm leading-relaxed pt-3">{step.detail}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUALITY STANDARDS ── */}
      <section ref={qualityRef} className="section-padding" style={{ background: '#08080F' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={qualityInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Shield className="w-4 h-4" /> Quality Benchmarks
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-100 mb-4">
              Standards We Ship To
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {qualityStandards.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={qualityInView ? { opacity: 1, y: 0 } : {}}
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
      <section ref={faqRef} className="section-padding" style={{ background: '#0C0C1A' }}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="section-badge mb-4">
              <Smartphone className="w-4 h-4" /> FAQ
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
      <section ref={relatedRef} className="section-padding" style={{ background: '#08080F' }}>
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
        title="Let's Build Your Mobile App"
        subtitle="iOS, Android, or cross-platform — we turn your mobile vision into a product users can't put down."
        primaryText="Start Your App Project"
        primaryHref="/contact"
        secondaryText="See Mobile Case Studies"
        secondaryHref="/case-studies"
      />
    </main>
  );
}
