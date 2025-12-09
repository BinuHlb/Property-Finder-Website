import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';
import { Card, CardHeaderComponent, CardTitleComponent, CardContentComponent } from './Card';
import { cn } from '../ui/utils';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  darkMode?: boolean;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message = 'We encountered an error while loading this content. Please try again.',
  onRetry,
  darkMode = false,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex items-center justify-center py-12 px-4',
        className
      )}
    >
      <Card darkMode={darkMode} className="max-w-md w-full">
        <CardContentComponent className="pt-6">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div
                className={cn(
                  'w-16 h-16 rounded-full flex items-center justify-center',
                  darkMode ? 'bg-red-900/30' : 'bg-red-50'
                )}
              >
                <AlertCircle
                  className={cn(
                    'w-8 h-8',
                    darkMode ? 'text-red-400' : 'text-red-600'
                  )}
                />
              </div>
            </div>
            <h3
              className={cn(
                'text-xl font-semibold mb-2',
                darkMode ? 'text-white' : 'text-gray-900'
              )}
            >
              {title}
            </h3>
            <p
              className={cn(
                'text-sm mb-6',
                darkMode ? 'text-gray-400' : 'text-gray-600'
              )}
            >
              {message}
            </p>
            {onRetry && (
              <Button onClick={onRetry} variant="outline">
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            )}
          </div>
        </CardContentComponent>
      </Card>
    </div>
  );
};

