import React from 'react';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectTrigger, SelectValue } from '../ui/select';
import { cn } from '../ui/utils';

interface FormFieldProps {
  label?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
  darkMode?: boolean;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  required = false,
  children,
  className,
  darkMode = false,
}) => {
  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <Label
          className={cn(
            darkMode ? 'text-gray-300' : 'text-gray-700',
            required && "after:content-['*'] after:ml-0.5 after:text-red-500"
          )}
        >
          {label}
        </Label>
      )}
      {children}
      {error && (
        <p className={cn('text-sm', darkMode ? 'text-red-400' : 'text-red-600')}>
          {error}
        </p>
      )}
    </div>
  );
};

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
  darkMode?: boolean;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  error,
  required,
  darkMode = false,
  className,
  ...props
}) => {
  return (
    <FormField label={label} error={error} required={required} darkMode={darkMode}>
      <Input
        className={cn(
          darkMode
            ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-400 focus:bg-slate-600'
            : 'bg-white border-gray-300 text-gray-900',
          error && 'border-red-500',
          className
        )}
        {...props}
      />
    </FormField>
  );
};

interface TextareaInputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  required?: boolean;
  darkMode?: boolean;
}

export const TextareaInput: React.FC<TextareaInputProps> = ({
  label,
  error,
  required,
  darkMode = false,
  className,
  ...props
}) => {
  return (
    <FormField label={label} error={error} required={required} darkMode={darkMode}>
      <Textarea
        className={cn(
          darkMode
            ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-400 focus:bg-slate-600'
            : 'bg-white border-gray-300 text-gray-900',
          error && 'border-red-500',
          className
        )}
        {...props}
      />
    </FormField>
  );
};

interface SelectInputProps {
  label?: string;
  error?: string;
  required?: boolean;
  darkMode?: boolean;
  placeholder?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export const SelectInput: React.FC<SelectInputProps> = ({
  label,
  error,
  required,
  darkMode = false,
  placeholder,
  value,
  onValueChange,
  children,
  className,
}) => {
  return (
    <FormField label={label} error={error} required={required} darkMode={darkMode}>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger
          className={cn(
            darkMode
              ? 'bg-slate-700 border-slate-600 text-white focus:bg-slate-600'
              : 'bg-white border-gray-300 text-gray-900',
            error && 'border-red-500',
            className
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className={darkMode ? 'bg-slate-800 border-slate-700' : ''}>
          {children}
        </SelectContent>
      </Select>
    </FormField>
  );
};

