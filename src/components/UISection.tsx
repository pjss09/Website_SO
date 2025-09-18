import React from 'react';

export default function UISection({ children, title }: { children: React.ReactNode; title?: string }) {
  return (
    <section className="max-w-6xl mx-auto my-8 px-4">
      {title && <h2 className="text-2xl font-extrabold mb-4 text-[var(--brand)]">{title}</h2>}
      <div>{children}</div>
    </section>
  );
}
