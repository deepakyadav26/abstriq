'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  badge?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className,
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'max-w-3xl',
        isCenter && 'mx-auto text-center',
        className
      )}
    >
      {badge && (
        <div className={cn('section-badge', dark && 'section-badge-dark')}>
          {badge}
        </div>
      )}

      <h2
        className={cn(
          'text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-tight tracking-tight',
          dark ? 'text-white' : 'text-gray-900',
          badge && 'mt-3'
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            'mt-5 text-lg sm:text-xl leading-relaxed',
            dark ? 'text-gray-300' : 'text-gray-500'
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
