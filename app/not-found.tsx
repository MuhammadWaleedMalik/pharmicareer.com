import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#5CAFC5]/10 via-white to-[#F8B22E]/10 flex items-center justify-center">
      <div className="text-center px-6 max-w-lg">
        <div className="text-8xl font-black mb-4 bg-gradient-to-r from-[#5CAFC5] to-[#F8B22E] bg-clip-text text-transparent">
          404
        </div>
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-3xl font-black text-gray-800 mb-3">Page Not Found</h1>
        <p className="text-gray-600 mb-8 text-sm leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link
            href="/"
            className="flex items-center gap-2 bg-[#5CAFC5] text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-[#4a9fb5] transition-colors shadow-lg text-sm"
          >
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <Link
            href="/find-job"
            className="flex items-center gap-2 bg-[#F8B22E] text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-[#e5a327] transition-colors shadow-lg text-sm"
          >
            <Search className="w-4 h-4" /> Find Jobs
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs text-gray-500">
          {[
            { href: '/about', label: 'About Us' },
            { href: '/contact', label: 'Contact' },
            { href: '/faqs', label: 'FAQs' },
          ].map(l => (
            <Link key={l.href} href={l.href} className="hover:text-[#5CAFC5] transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
