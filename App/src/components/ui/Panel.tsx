import React from 'react';

type PanelProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Panel({ children, className = '' }: PanelProps) {
  return (
    <div className={`relative bg-[#F4F0E8]/40 backdrop-blur-xl border border-[#203565]/20 p-8 sm:p-12 shadow-2xl ${className}`}>
      {children}
    </div>
  );
}
