'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import Link from 'next/link';
import React from 'react';

interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const variantClass: Record<string, string> = {
  primary: 'cta-primary',
  secondary: 'cta-secondary',
  ghost: 'cta-ghost',
};

const sizeClass: Record<string, string> = {
  sm: '!py-[10px] !px-[20px] !text-sm !rounded-[10px]',
  md: '',
  lg: '!py-[18px] !px-[40px] !text-lg !rounded-[14px]',
};

export default function CTAButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  icon,
  disabled = false,
  type = 'button',
}: CTAButtonProps) {
  const classes = cn(
    variantClass[variant],
    sizeClass[size],
    disabled && 'opacity-50 pointer-events-none',
    className
  );

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring' as const, stiffness: 400, damping: 20 },
  };

  if (href) {
    return (
      <motion.div {...motionProps} style={{ display: 'inline-flex' }}>
        <Link href={href} className={classes}>
          {icon && <span className="flex-shrink-0">{icon}</span>}
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </motion.button>
  );
}
