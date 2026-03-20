'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  Menu, X, ChevronDown, Globe, Smartphone, Brain,
  Factory, ShoppingCart, BarChart3, ArrowRight,
} from 'lucide-react';

const SERVICES = [
  { name: 'Web Development',      slug: 'web-development',      icon: Globe,        desc: 'Scalable web apps & platforms' },
  { name: 'App Development',      slug: 'app-development',      icon: Smartphone,   desc: 'iOS, Android & cross-platform' },
  { name: 'Agentic AI Solutions', slug: 'agentic-ai-solutions', icon: Brain,        desc: 'LLMs, agents & automation' },
  { name: 'Industrial Automation',slug: 'industrial-automation', icon: Factory,      desc: 'IIoT, PLC & smart manufacturing' },
  { name: 'E-commerce Development',slug:'ecommerce-development', icon: ShoppingCart, desc: 'Shopify, custom & headless' },
  { name: 'CRM/ERP Development',  slug: 'crm-erp-development',  icon: BarChart3,    desc: 'Salesforce, SAP, Odoo & custom' },
];

export default function Navbar() {
  const [isOpen,             setIsOpen]             = useState(false);
  const [servicesOpen,       setServicesOpen]       = useState(false);
  const [scrolled,           setScrolled]           = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname   = usePathname();
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  /* shared link class builder */
  const navLink = (href: string) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:text-orange-400 hover:bg-orange-500/10 ${
      pathname === href || (href !== '/' && pathname.startsWith(href))
        ? 'text-orange-400 bg-orange-500/10'
        : 'text-slate-300'
    }`;

  return (
    <>
      {/* ── Fixed Header ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#08080F]/92 backdrop-blur-xl shadow-lg shadow-black/30 border-b border-white/[0.07]'
            : 'bg-transparent'
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo — light variant for dark background */}
            <Link href="/" className="flex items-center">
              <Image
                src="/logo-light.svg"
                alt="Abstriq"
                width={120}
                height={43}
                priority
                className="h-9 w-auto"
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              <Link href="/about" className={navLink('/about')}>About</Link>

              {[
                { name: 'Careers',      href: '/careers' },
                { name: 'Industries',   href: '/industries' },
                { name: 'Case Studies', href: '/case-studies' },
                { name: 'Blog',         href: '/blog' },
              ].map(({ name, href }) => (
                <Link key={href} href={href} className={navLink(href)}>{name}</Link>
              ))}

              {/* Services mega-menu (last position) */}
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:text-orange-400 hover:bg-orange-500/10 ${
                    pathname.startsWith('/services') ? 'text-orange-400 bg-orange-500/10' : 'text-slate-300'
                  }`}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      ref={megaMenuRef}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full right-0 mt-2 w-[520px] glass-card p-5 shadow-2xl shadow-black/50 border border-white/[0.09]"
                    >
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {SERVICES.map(({ name, slug, icon: Icon, desc }) => (
                          <Link
                            key={slug}
                            href={`/services/${slug}`}
                            className="flex items-start gap-3 p-3 rounded-xl hover:bg-orange-500/10 group transition-colors"
                          >
                            <div className="w-9 h-9 rounded-lg bg-orange-500/15 flex items-center justify-center text-orange-400 shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-slate-200 group-hover:text-orange-400 transition-colors leading-tight">{name}</div>
                              <div className="text-xs text-slate-500 mt-0.5">{desc}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="pt-3 border-t border-white/[0.07]">
                        <Link
                          href="/services"
                          className="flex items-center gap-2 text-sm font-semibold text-orange-400 hover:gap-3 transition-all"
                        >
                          View All Services <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/contact"
                className="text-sm font-medium text-slate-400 hover:text-orange-400 transition-colors px-3 py-2"
              >
                Contact
              </Link>
              <Link href="/contact" className="cta-primary !py-2.5 !px-5 !text-sm">
                Get a Quote
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-white/10 transition-colors"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-[85vw] max-w-sm bg-[#0C0C1A] border-l border-white/[0.08] shadow-2xl overflow-y-auto"
            >
              <div className="p-6 pt-20">
                <nav className="space-y-1">
                  <Link
                    href="/about"
                    className="block px-4 py-3 rounded-xl text-slate-300 hover:bg-orange-500/10 hover:text-orange-400 font-medium transition-colors"
                  >
                    About
                  </Link>

                  <div>
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-slate-300 hover:bg-orange-500/10 hover:text-orange-400 font-medium transition-colors"
                    >
                      Services
                      <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden ml-4"
                        >
                          {SERVICES.map(({ name, slug, icon: Icon }) => (
                            <Link
                              key={slug}
                              href={`/services/${slug}`}
                              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-slate-400 hover:bg-orange-500/10 hover:text-orange-400 transition-colors"
                            >
                              <Icon className="w-4 h-4 text-orange-500 shrink-0" />
                              {name}
                            </Link>
                          ))}
                          <Link href="/services" className="block px-4 py-2.5 text-sm font-semibold text-orange-400 hover:bg-orange-500/10 rounded-xl transition-colors">
                            All Services →
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {[
                    { name: 'Careers',      href: '/careers' },
                    { name: 'Industries',   href: '/industries' },
                    { name: 'Case Studies', href: '/case-studies' },
                    { name: 'Blog',         href: '/blog' },
                    { name: 'Contact',      href: '/contact' },
                  ].map(({ name, href }) => (
                    <Link
                      key={href}
                      href={href}
                      className="block px-4 py-3 rounded-xl text-slate-300 hover:bg-orange-500/10 hover:text-orange-400 font-medium transition-colors"
                    >
                      {name}
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 pt-6 border-t border-white/[0.07]">
                  <Link href="/contact" className="cta-primary w-full justify-center">
                    Get a Free Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
