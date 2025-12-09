import React from 'react';
import { cn } from '../ui/utils';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  darkMode?: boolean;
  className?: string;
  text?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  darkMode = false,
  className,
  text,
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={cn('flex flex-col items-center justify-center gap-4', className)}>
      <Loader2
        className={cn(
          'animate-spin',
          sizeClasses[size],
          darkMode ? 'text-blue-400' : 'text-blue-600'
        )}
      />
      {text && (
        <p className={cn('text-sm', darkMode ? 'text-gray-400' : 'text-gray-600')}>
          {text}
        </p>
      )}
    </div>
  );
};

