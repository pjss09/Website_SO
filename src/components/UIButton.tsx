import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'outline';
};

export default function UIButton({ variant = 'primary', className = '', children, ...rest }: Props) {
  const base = 'px-4 py-2 rounded-full font-semibold shadow transition';
  const styles = {
    primary: 'bg-[var(--brand)] text-white hover:bg-[var(--brand-strong)] transition-transform active:scale-95',
    ghost: 'bg-transparent text-[var(--brand)] border border-[var(--surface)] hover:bg-[var(--accent)]',
    outline: 'bg-transparent text-[var(--brand-strong)] border border-[var(--brand-gold)]'
  } as const;
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
