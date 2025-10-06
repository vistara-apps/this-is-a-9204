import React, { ReactNode } from 'react';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main className="pt-20">
        {children}
      </main>
    </div>
  );
}