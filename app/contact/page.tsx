import type { Metadata } from 'next';
import { COMPANY } from '@/lib/constants';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Abstriq — Start Your Project',
  description:
    "Get in touch with Abstriq to discuss your web development, app development, AI, or industrial automation project. We respond within 24 hours. Based in Gurugram, India — serving US, EU & India.",
  alternates: { canonical: `${COMPANY.siteUrl}/contact` },
  openGraph: {
    title: 'Contact Abstriq — Start Your Project',
    description: "Tell us about your project. We'll get back to you within 24 hours.",
    url: `${COMPANY.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
