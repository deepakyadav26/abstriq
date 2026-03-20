import type { Metadata } from 'next';
import { COMPANY } from '@/lib/constants';
import BlogClient from './BlogClient';

export const metadata: Metadata = {
  title: 'Blog — Insights on Web Dev, AI & Tech | Abstriq',
  description:
    'The Abstriq blog — expert insights on web development, agentic AI, industrial automation, e-commerce, and building global technology products from India.',
  alternates: { canonical: `${COMPANY.siteUrl}/blog` },
  openGraph: {
    title: 'Blog — Abstriq',
    description: 'Insights on web development, AI, automation, and building global tech products.',
    url: `${COMPANY.siteUrl}/blog`,
    type: 'website',
  },
};

export default function BlogPage() {
  return <BlogClient />;
}
