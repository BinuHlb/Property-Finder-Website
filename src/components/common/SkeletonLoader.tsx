import React from 'react';
import { cn } from '../ui/utils';
import { Skeleton } from '../ui/skeleton';

interface SkeletonLoaderProps {
  darkMode?: boolean;
  count?: number;
  className?: string;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  darkMode = false,
  count = 1,
  className,
}) => {
  return (
    <div className={cn('space-y-4', className)}>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={cn(
            'rounded-2xl overflow-hidden',
            darkMode ? 'bg-slate-800' : 'bg-gray-200'
          )}
        >
          <Skeleton className={cn('h-64 w-full', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
          <div className="p-4 space-y-2">
            <Skeleton className={cn('h-6 w-3/4', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
            <Skeleton className={cn('h-4 w-1/2', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
            <Skeleton className={cn('h-4 w-2/3', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
          </div>
        </div>
      ))}
    </div>
  );
};

export const PropertyCardSkeleton: React.FC<{ darkMode?: boolean }> = ({ darkMode = false }) => {
  return (
    <div
      className={cn(
        'rounded-2xl overflow-hidden',
        darkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-gray-200'
      )}
    >
      <Skeleton className={cn('h-64 w-full', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
      <div className="p-4 space-y-3">
        <Skeleton className={cn('h-6 w-3/4', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
        <Skeleton className={cn('h-4 w-1/2', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
        <div className="flex gap-4">
          <Skeleton className={cn('h-4 w-16', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
          <Skeleton className={cn('h-4 w-16', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
          <Skeleton className={cn('h-4 w-16', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
        </div>
        <Skeleton className={cn('h-10 w-full', darkMode ? 'bg-slate-700' : 'bg-gray-300')} />
      </div>
    </div>
  );
};

