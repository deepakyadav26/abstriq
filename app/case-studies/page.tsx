import type { Metadata } from 'next';
import CaseStudiesClient from './CaseStudiesClient';
import { COMPANY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Case Studies — Technology Success Stories | Abstriq',
  description:
    'Explore how Abstriq has helped US, EU, and Indian enterprises achieve measurable results across e-commerce, AI, industrial automation, web development, and mobile app development.',
  alternates: { canonical: `${COMPANY.siteUrl}/case-studies` },
  openGraph: {
    title: 'Case Studies — Technology Success Stories | Abstriq',
    description:
      'Real results from real clients. 150+ successful projects, $2.5B+ client revenue impacted, 98% client retention across 12+ countries.',
    url: `${COMPANY.siteUrl}/case-studies`,
    images: [{ url: '/images/og-case-studies.png', width: 1200, height: 630 }],
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesClient />;
}
