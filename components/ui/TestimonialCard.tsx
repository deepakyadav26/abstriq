'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import Image from 'next/image';

interface Testimonial {
  name: string;
  title: string;
  company: string;
  quote: string;
  rating: number;
  service?: string;
  avatar?: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={15}
          className={cn(
            i < rating ? 'star-filled' : 'text-gray-200 fill-gray-200'
          )}
        />
      ))}
    </div>
  );
}

function AvatarPlaceholder({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  // Deterministic background from name
  const colors = [
    'from-orange-400 to-orange-600',
    'from-blue-400 to-indigo-600',
    'from-purple-400 to-pink-600',
    'from-emerald-400 to-teal-600',
    'from-rose-400 to-red-600',
  ];
  const colorIndex = name.charCodeAt(0) % colors.length;

  return (
    <div
      className={cn(
        'w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 bg-gradient-to-br',
        colors[colorIndex]
      )}
    >
      {initials}
    </div>
  );
}

export default function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'glass-card p-6 sm:p-7 flex flex-col h-full relative overflow-hidden group card-hover',
        className
      )}
    >
      {/* Decorative quote mark */}
      <div className="absolute top-4 right-5 text-orange-100 pointer-events-none select-none transition-colors duration-300 group-hover:text-orange-200">
        <Quote size={56} strokeWidth={1} className="fill-current" />
      </div>

      {/* Top row: rating + service badge */}
      <div className="flex items-center justify-between mb-5 relative z-10">
        <StarRating rating={Math.min(5, Math.max(0, testimonial.rating))} />
        {testimonial.service && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-100">
            {testimonial.service}
          </span>
        )}
      </div>

      {/* Quote */}
      <blockquote className="flex-1 relative z-10">
        <p className="text-gray-700 text-[0.9375rem] italic leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      {/* Divider */}
      <div className="h-px bg-gray-100 my-5 relative z-10" />

      {/* Person info */}
      <div className="flex items-center gap-3 relative z-10">
        {testimonial.avatar ? (
          <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-orange-100">
            <Image
              src={testimonial.avatar}
              alt={testimonial.name}
              fill
              unoptimized
              className="object-cover"
            />
          </div>
        ) : (
          <AvatarPlaceholder name={testimonial.name} />
        )}

        <div className="min-w-0">
          <p className="font-semibold text-gray-900 text-sm leading-tight truncate">
            {testimonial.name}
          </p>
          <p className="text-gray-400 text-xs mt-0.5 truncate">
            {testimonial.title}
            {testimonial.company && (
              <>
                {' · '}
                <span className="text-orange-500 font-medium">{testimonial.company}</span>
              </>
            )}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
