import React from 'react';
import { Card as ShadcnCard, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/card';
import { cn } from '../ui/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  darkMode?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, darkMode = false }) => {
  return (
    <ShadcnCard
      className={cn(
        darkMode
          ? 'bg-slate-800 border-slate-700'
          : 'bg-white border-gray-200',
        className
      )}
    >
      {children}
    </ShadcnCard>
  );
};

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const CardHeaderComponent: React.FC<CardHeaderProps> = ({ children, className }) => {
  return <CardHeader className={className}>{children}</CardHeader>;
};

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
  darkMode?: boolean;
}

export const CardTitleComponent: React.FC<CardTitleProps> = ({ children, className, darkMode = false }) => {
  return (
    <CardTitle
      className={cn(
        darkMode ? 'text-white' : 'text-gray-900',
        className
      )}
    >
      {children}
    </CardTitle>
  );
};

interface CardDescriptionProps {
  children: React.ReactNode;
  className?: string;
  darkMode?: boolean;
}

export const CardDescriptionComponent: React.FC<CardDescriptionProps> = ({
  children,
  className,
  darkMode = false,
}) => {
  return (
    <CardDescription
      className={cn(
        darkMode ? 'text-gray-400' : 'text-gray-600',
        className
      )}
    >
      {children}
    </CardDescription>
  );
};

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const CardContentComponent: React.FC<CardContentProps> = ({ children, className }) => {
  return <CardContent className={className}>{children}</CardContent>;
};

interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export const CardFooterComponent: React.FC<CardFooterProps> = ({ children, className }) => {
  return <CardFooter className={className}>{children}</CardFooter>;
};

