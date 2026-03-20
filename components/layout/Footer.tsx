'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Instagram, ArrowRight } from 'lucide-react';
import { COMPANY } from '@/lib/constants';

const SERVICES_LINKS = [
  { name: 'Web Development', href: '/services/web-development' },
  { name: 'App Development', href: '/services/app-development' },
  { name: 'Agentic AI Solutions', href: '/services/agentic-ai-solutions' },
  { name: 'Industrial Automation', href: '/services/industrial-automation' },
  { name: 'E-commerce Development', href: '/services/ecommerce-development' },
  { name: 'CRM/ERP Development', href: '/services/crm-erp-development' },
];

const COMPANY_LINKS = [
  { name: 'About Us', href: '/about' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Blog', href: '/blog' },
  { name: 'Careers', href: '/careers' },
  { name: 'Contact', href: '/contact' },
];

const INDUSTRIES_LINKS = [
  { name: 'Healthcare', href: '/industries#healthcare' },
  { name: 'Fintech', href: '/industries#fintech' },
  { name: 'E-commerce & Retail', href: '/industries#ecommerce' },
  { name: 'Manufacturing', href: '/industries#manufacturing' },
  { name: 'Education & EdTech', href: '/industries#education' },
  { name: 'SaaS & Startups', href: '/industries#saas' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: '#05050D' }} role="contentinfo">
      {/* Decorative top border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

      {/* Main Footer */}
      <div className="section-container section-padding-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center mb-4">
              <Image
                src="/logo-light.svg"
                alt="Abstriq"
                width={120}
                height={43}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-5 max-w-xs">
              Engineering digital excellence from India to the world. Your trusted technology partner for web, mobile, AI, and automation solutions.
            </p>

            {/* Contact Info */}
            <div className="space-y-2.5 mb-5">
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 text-sm text-slate-500 hover:text-orange-400 transition-colors">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                {COMPANY.email}
              </a>
              <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-2 text-sm text-slate-500 hover:text-orange-400 transition-colors">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                {COMPANY.phone}
              </a>
              <div className="flex items-start gap-2 text-sm text-slate-500">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span>{COMPANY.address.line1}, {COMPANY.address.line2}, {COMPANY.address.country}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Linkedin, href: COMPANY.social.linkedin, label: 'LinkedIn' },
                { icon: Twitter, href: COMPANY.social.twitter, label: 'Twitter' },
                { icon: Github, href: COMPANY.social.github, label: 'GitHub' },
                { icon: Instagram, href: COMPANY.social.instagram, label: 'Instagram' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-slate-500 hover:bg-orange-500 hover:border-orange-500 hover:text-white transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-display font-semibold text-slate-200 mb-4">Services</h3>
            <ul className="space-y-2.5">
              {SERVICES_LINKS.map(({ name, href }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-slate-500 hover:text-orange-400 transition-colors flex items-center gap-1 group">
                    <ArrowRight className="w-3 h-3 text-orange-500 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-display font-semibold text-slate-200 mb-4">Company</h3>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map(({ name, href }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-slate-500 hover:text-orange-400 transition-colors flex items-center gap-1 group">
                    <ArrowRight className="w-3 h-3 text-orange-500 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries Column */}
          <div>
            <h3 className="font-display font-semibold text-slate-200 mb-4">Industries</h3>
            <ul className="space-y-2.5">
              {INDUSTRIES_LINKS.map(({ name, href }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-slate-500 hover:text-orange-400 transition-colors flex items-center gap-1 group">
                    <ArrowRight className="w-3 h-3 text-orange-500 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-slate-300 mb-3">Stay Updated</h4>
              <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-white/[0.05] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors min-w-0"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors shrink-0"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.06]">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-5">
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} Abstriq Technologies Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/privacy-policy" className="text-xs text-slate-600 hover:text-orange-400 transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="text-xs text-slate-600 hover:text-orange-400 transition-colors">Terms of Service</Link>
              <Link href="/sitemap.xml" className="text-xs text-slate-600 hover:text-orange-400 transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
