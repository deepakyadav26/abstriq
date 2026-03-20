import { MetadataRoute } from 'next';
import { COMPANY } from '@/lib/constants';

export const dynamic = 'force-static';

const BASE = COMPANY.siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const staticPages = [
    { url: BASE, priority: 1.0, changeFrequency: 'weekly' as const },
    { url: `${BASE}/about`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${BASE}/services`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/services/web-development`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/services/app-development`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/services/agentic-ai-solutions`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/services/industrial-automation`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/services/ecommerce-development`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/services/crm-erp-development`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/industries`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${BASE}/case-studies`, priority: 0.8, changeFrequency: 'weekly' as const },
    { url: `${BASE}/case-studies/retailedge-ecommerce-transformation`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/case-studies/healthfirst-ai-chatbot`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/case-studies/logiflow-industrial-iot`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/case-studies/eduspark-learning-platform`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/case-studies/financehub-mobile-app`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/blog`, priority: 0.8, changeFrequency: 'weekly' as const },
    { url: `${BASE}/blog/why-indian-tech-companies-best-choice-us-eu`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/blog/rise-of-agentic-ai-autonomous-agents-transforming-business`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/blog/choosing-right-ecommerce-platform-comprehensive-guide`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/blog/industrial-iot-bridging-gap-ot-it`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/blog/custom-crm-vs-salesforce-when-build-vs-buy`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/blog/nextjs-vs-react-choosing-right-framework`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/blog/true-cost-digital-transformation-enterprise-guide`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/blog/ai-revolutionizing-manufacturing-real-world-use-cases`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${BASE}/contact`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE}/careers`, priority: 0.7, changeFrequency: 'weekly' as const },
    { url: `${BASE}/privacy-policy`, priority: 0.3, changeFrequency: 'yearly' as const },
    { url: `${BASE}/terms-of-service`, priority: 0.3, changeFrequency: 'yearly' as const },
  ];

  return staticPages.map((page) => ({
    url: page.url,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
