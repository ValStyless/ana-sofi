import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer/Footer';

interface LayoutProps {
  children: React.ReactNode;
  onOpenLogin?: () => void;
}

export default function Layout({ children, onOpenLogin }: LayoutProps) {
  return (
    <div className="min-h-screen bg-paper dark:bg-ink text-ink dark:text-ink-100 relative">
      <Navbar onOpenLogin={onOpenLogin ?? (() => {})} />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
