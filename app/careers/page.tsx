import type { Metadata } from 'next';
import { COMPANY } from '@/lib/constants';
import CareersClient from './CareersClient';

export const metadata: Metadata = {
  title: 'Careers at Abstriq — Join Our Growing Tech Team',
  description:
    'Join Abstriq Technologies — a fast-growing India-based global software company. We\'re hiring React developers, AI engineers, DevOps, UX designers, and more. 100% remote-friendly.',
  alternates: { canonical: `${COMPANY.siteUrl}/careers` },
  openGraph: {
    title: 'Careers at Abstriq — Join Our Growing Tech Team',
    description: "We're hiring across engineering, AI, design, and automation. Remote-friendly, great benefits.",
    url: `${COMPANY.siteUrl}/careers`,
  },
};

export default function CareersPage() {
  return <CareersClient />;
}
