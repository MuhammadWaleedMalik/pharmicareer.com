import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import Footer from '@/components/Footer';
import { ReactNode } from 'react';

interface PageLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumb?: string;
}

export default function PageLayout({ children, title, subtitle, breadcrumb }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      <div className="ml-[180px]">
        <Header />
        {(title || breadcrumb) && (
          <div className="bg-gradient-to-r from-[#5CAFC5] to-[#3d8fa6] text-white py-8 px-8 shadow-inner">
            <div className="max-w-[1400px] mx-auto">
              {breadcrumb && (
                <div className="flex items-center gap-2 text-white/60 text-xs mb-2 uppercase tracking-widest">
                  <a href="/" className="hover:text-white transition-colors">Home</a>
                  <span>/</span>
                  <span className="text-white/80">{breadcrumb}</span>
                </div>
              )}
              {title && <h1 className="text-3xl font-black mb-1">{title}</h1>}
              {subtitle && <p className="text-white/75 text-sm max-w-2xl">{subtitle}</p>}
            </div>
          </div>
        )}
        <main className="max-w-[1400px] mx-auto px-6 py-8">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
