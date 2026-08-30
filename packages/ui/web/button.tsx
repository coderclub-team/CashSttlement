import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'danger';
  children?: React.ReactNode;
};

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-md font-semibold transition-colors focus:outline-none';
  const variants: Record<string, string> = {
    primary: 'bg-primary text-primary-foreground hover:opacity-95 px-4 py-2',
    ghost: 'bg-transparent text-foreground px-3 py-2',
    danger: 'bg-destructive text-destructive-foreground px-4 py-2',
  };
  const cls = [base, variants[variant], className].filter(Boolean).join(' ');
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
