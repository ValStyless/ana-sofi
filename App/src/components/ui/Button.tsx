import React from 'react';

type ButtonProps = React.HTMLAttributes<HTMLElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  as?: 'a' | 'button';
  href?: string;
  children: React.ReactNode;
};

export default function Button({ variant = 'primary', as = 'button', href, children, className = '', ...rest }: ButtonProps) {
  const base = 'inline-flex items-center justify-center px-6 py-3 rounded-2xl font-lato text-sm transition-colors duration-200';
  const variants: Record<string, string> = {
    primary: 'bg-[#0D1E3B] text-[#F4F0E8] border border-[#0D1E3B] hover:bg-[#C5A28C] hover:text-[#0D1E3B]',
    secondary: 'bg-white text-[#0D1E3B] border border-[#203565]/40 hover:border-[#C5A28C] hover:text-[#C5A28C]',
    ghost: 'bg-transparent text-[#0D1E3B]'
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (as === 'a') {
    return (
      <a href={href} className={classes} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
