
import React from 'react';

interface SectionProps {
  title: string;
  id: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, id, children }) => {
  return (
    <section id={id} className="py-12 border-b border-border last:border-b-0">
      <h2 className="text-3xl font-bold mb-8 text-text-primary relative inline-block">
        {title}
        <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-accent"></span>
      </h2>
      {children}
    </section>
  );
};
