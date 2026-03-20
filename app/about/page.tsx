import type { Metadata } from 'next';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Linkedin,
  Award,
  Globe,
  Users,
  Target,
  Eye,
  Heart,
  MapPin,
} from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import CTABand from '@/components/sections/CTABand';
import { COMPANY } from '@/lib/constants';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: "About Abstriq — India's Premier Technology Services Company",
  description:
    "Learn about Abstriq — founded in 2018 in Gurugram, India. Our mission, leadership team, culture, and journey to becoming a global technology services partner for enterprises in the US, EU, and India.",
  alternates: { canonical: `${COMPANY.siteUrl}/about` },
  openGraph: {
    title: "About Abstriq — India's Premier Technology Services Company",
    description:
      "Founded in 2018 in Gurugram, India. We deliver world-class technology solutions to enterprises in 12+ countries.",
    url: `${COMPANY.siteUrl}/about`,
    images: [{ url: '/images/og-about.png', width: 1200, height: 630 }],
  },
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
  foundingDate: COMPANY.founded,
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 50 },
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.address.line1,
    addressLocality: 'Gurugram',
    addressRegion: 'Haryana',
    postalCode: '122002',
    addressCountry: 'IN',
  },
  sameAs: Object.values(COMPANY.social),
  areaServed: ['US', 'EU', 'IN'],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <AboutClient />
    </>
  );
}
