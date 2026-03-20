import { cn } from '@/lib/utils';
import React from 'react';

interface GlassCardProps {
  as?: React.ElementType;
  className?: string;
  dark?: boolean;
  hover?: boolean;
  children?: React.ReactNode;
  [key: string]: unknown;
}

export default function GlassCard({
  as: Component = 'div',
  children,
  className,
  dark = false,
  hover = false,
  ...rest
}: GlassCardProps) {
  const classes = cn(
    dark ? 'glass-card-dark' : 'glass-card',
    hover && 'card-hover gradient-border-animated',
    className
  );

  return React.createElement(Component, { className: classes, ...rest }, children);
}
