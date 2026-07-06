import React, { useEffect, useRef, useState } from 'react';

type Props = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
  className?: string;
  threshold?: number;
  placeholder?: React.ReactNode;
};

export default function LazyImage({ src, alt, className, threshold = 0.1, placeholder, ...rest }: Props) {
  const ref = useRef<HTMLImageElement | null>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            obs.disconnect();
          }
        });
      },
      { threshold }
    );
    obs.observe(ref.current as Element);
    return () => obs.disconnect();
  }, [threshold]);

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      {!inView && (placeholder ?? <div className="w-full h-full bg-gray-100" />)}
      {inView && (
        <img
          ref={ref}
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setLoaded(true)}
          {...rest}
        />
      )}
    </div>
  );
}
