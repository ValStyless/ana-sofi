import React from "react";

export default function ImageGallery({ images }: { images: string[] }) {
  if (!images || images.length === 0) return null;
  const gridCols = images.length === 1 ? 'grid-cols-1' : images.length === 2 ? 'grid-cols-2' : 'grid-cols-3';
  
  return (
    <div className={`grid gap-2 mt-4 ${gridCols}`}>
      {images.map((img, idx) => (
        <img 
          key={idx} 
          src={img} 
          alt={`adjunto-${idx}`} 
          className="rounded-xl object-cover w-full h-40 md:h-60 border border-[#203565]/20 shadow-sm" 
        />
      ))}
    </div>
  );
}