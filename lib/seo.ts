import { Metadata } from 'next';
import { COMPANY } from './constants';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
}

export function generateMetadata({
  title,
  description,
  path = '',
  image = '/images/og-default.png',
  type = 'website',
}: SEOProps): Metadata {
  const url = `${COMPANY.siteUrl}${path}`;
  const fullTitle = path === '' ? title : `${title} | ${COMPANY.name}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(COMPANY.siteUrl),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: COMPANY.name,
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
