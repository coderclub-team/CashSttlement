import React from 'react';

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`border border-border rounded-md px-3 py-2 bg-card text-foreground focus:ring-2 focus:ring-ring ${props.className ?? ''}`}
    />
  );
}
