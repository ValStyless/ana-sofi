import React from 'react';

type MediaCardProps = {
  src: string;
  alt?: string;
  className?: string;
};

export default function MediaCard({ src, alt = '', className = '' }: MediaCardProps) {
  return (
    <div className={`relative w-full max-w-[420px] p-1 ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 border border-[#203565]/20 z-0" />
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#203565]/20 bg-[#F4F0E8] z-10 shadow-lg">
        <div aria-hidden="true" className="absolute top-4 left-4 right-4 flex justify-between items-center z-30 pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] text-white/80 font-lato tracking-widest font-lato drop-shadow-md">REC</span>
          </div>
        </div>
        <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
      </div>
    </div>
  );
}
