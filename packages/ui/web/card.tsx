import React from 'react';

export function Card({ children, className = '', ...props }: any) {
  return (
    <div className={`rounded-lg border border-border bg-card p-4 ${className}`} {...props}>
      {children}
    </div>
  );
}
