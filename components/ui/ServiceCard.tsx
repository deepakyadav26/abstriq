'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import Link from 'next/link';

interface Service {
  name: string;
  slug: string;
  shortDescription: string;
  icon: string;
  features?: string[];
}

interface ServiceCardProps {
  service: Service;
  className?: string;
}

function DynamicIcon({ name, ...props }: { name: string } & LucideIcons.LucideProps) {
  const Icon = (LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>)[name];
  if (!Icon) {
    const Fallback = LucideIcons.Layers;
    return <Fallback {...props} />;
  }
  return <Icon {...props} />;
}

export default function ServiceCard({ service, className }: ServiceCardProps) {
  const shownFeatures = service.features?.slice(0, 4) ?? [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'glass-card gradient-border-animated card-hover group p-6 flex flex-col h-full',
        className
      )}
    >
      {/* Icon */}
      <div className="service-icon mb-5 group-hover:scale-110 transition-transform duration-300">
        <DynamicIcon name={service.icon} size={26} strokeWidth={1.75} />
      </div>

      {/* Name */}
      <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
        {service.name}
      </h3>

      {/* Description */}
      <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">
        {service.shortDescription}
      </p>

      {/* Features */}
      {shownFeatures.length > 0 && (
        <ul className="flex flex-col gap-2 mb-6">
          {shownFeatures.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
              <span className="flex-shrink-0 w-4 h-4 rounded-full bg-orange-50 flex items-center justify-center">
                <Check size={10} className="text-orange-500" strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}
        </ul>
      )}

      {/* CTA */}
      <Link
        href={`/services/${service.slug}`}
        className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors mt-auto"
      >
        Learn More
        <ArrowRight
          size={15}
          className="transition-transform duration-200 group-hover/link:translate-x-1"
        />
      </Link>
    </motion.div>
  );
}
