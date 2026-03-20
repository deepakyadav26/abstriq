import { cn } from '@/lib/utils';
import Image from 'next/image';

interface Logo {
  name: string;
  src?: string;
}

interface LogoMarqueeProps {
  logos: Logo[];
  speed?: 'slow' | 'normal' | 'fast';
  className?: string;
}

const speedDuration: Record<string, string> = {
  slow: '50s',
  normal: '30s',
  fast: '15s',
};

export default function LogoMarquee({
  logos,
  speed = 'normal',
  className,
}: LogoMarqueeProps) {
  // Duplicate items for seamless infinite loop
  const doubled = [...logos, ...logos];
  const duration = speedDuration[speed];

  return (
    <div
      className={cn('overflow-hidden relative', className)}
      aria-label="Logo marquee"
    >
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white/90 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white/90 to-transparent z-10 pointer-events-none" />

      <div
        className="marquee-track"
        style={{ animationDuration: duration }}
      >
        {doubled.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex items-center justify-center flex-shrink-0 mx-8 sm:mx-12"
          >
            {logo.src ? (
              <div className="relative h-10 w-28 flex items-center">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  unoptimized
                  className="object-contain opacity-60 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                />
              </div>
            ) : (
              <span
                className="text-gray-400 font-semibold text-base sm:text-lg hover:text-gray-600 transition-colors duration-300 whitespace-nowrap tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {logo.name}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
