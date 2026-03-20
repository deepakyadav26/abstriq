import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Activity,
  CreditCard,
  ShoppingBag,
  Factory,
  GraduationCap,
  Truck,
  Building2,
  Layers,
  ArrowRight,
  XCircle,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import CTABand from '@/components/sections/CTABand';
import { COMPANY } from '@/lib/constants';
import IndustriesClient from './IndustriesClient';

export const metadata: Metadata = {
  title: 'Industries We Serve — Abstriq Technology Services',
  description:
    'Abstriq delivers purpose-built technology solutions for Healthcare, Fintech, E-commerce, Manufacturing, Education, Logistics, Real Estate, and SaaS industries. Deep domain expertise meets engineering excellence.',
  alternates: { canonical: `${COMPANY.siteUrl}/industries` },
  openGraph: {
    title: 'Industries We Serve — Abstriq Technology Services',
    description:
      'Purpose-built technology for 8 industries — from HIPAA-compliant healthcare platforms to Industry 4.0 manufacturing automation.',
    url: `${COMPANY.siteUrl}/industries`,
    images: [{ url: '/images/og-industries.png', width: 1200, height: 630 }],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: COMPANY.siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Industries', item: `${COMPANY.siteUrl}/industries` },
  ],
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <IndustriesClient />
    </>
  );
}
