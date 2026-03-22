import React from 'react';
import { cn } from '@/src/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'low' | 'lowest' | 'high';
  children?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ className, variant = 'lowest', children, ...props }) => {
  const variants = {
    default: 'bg-surface',
    low: 'bg-surface-container-low',
    lowest: 'bg-surface-container-lowest',
    high: 'bg-surface-container-high',
  };

  return (
    <div
      className={cn(
        'rounded-xl editorial-shadow transition-all',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
