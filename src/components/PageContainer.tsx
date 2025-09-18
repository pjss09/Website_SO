import React from 'react';

export default function PageContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full min-h-[60vh] py-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">{children}</div>
    </div>
  );
}
