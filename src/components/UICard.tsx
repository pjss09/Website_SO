import React from 'react';

export default function UICard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[var(--card-bg)] border border-transparent rounded-xl p-6 shadow-sm subtle-fade hover:shadow-md ${className}`}>
      {children}
    </div>
  );
}
