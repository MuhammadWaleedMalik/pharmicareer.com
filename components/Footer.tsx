'use client';

import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Youtube, ArrowUp } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    'Healthecareer': [
      { label: 'About Us', href: '/about' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Partners', href: '/partners' },
      { label: 'Contribute', href: '/contribute' },
    ],
    'Resources': [
      { label: 'Articles', href: '/articles' },
      { label: 'Today Stories', href: '/stories' },
      { label: 'Press Releases', href: '/press-releases' },
      { label: 'Events', href: '/events' },
    ],
    'Jobs': [
      { label: 'Find a Job', href: '/find-job' },
      { label: 'Post a Job', href: '/post-job' },
      { label: 'Company Directory', href: '/directory' },
      { label: 'FAQs', href: '/faqs' },
    ],
    'Legal': [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/legal' },
      { label: 'Editorial Guidelines', href: '/guidelines' },
      { label: 'Cookie Policy', href: '/legal' },
    ],
  };

  return (
    <>
      <div className="bg-gradient-to-br from-gray-100 to-[#EEEFF1] py-10 px-6 border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto">
          {/* Logo */}
          <div className="mb-8">
            <h2 className="text-2xl font-black">
              <span className="text-[#5CAFC5]">HEALTHE</span>
              <span className="text-gray-600">CAREER</span>
            </h2>
            <p className="text-xs text-gray-500 mt-1">Healthcare Jobs & Industry Resources • 25 Years of Excellence</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section}>
                <h3 className="font-bold text-gray-800 mb-3 text-sm">{section}</h3>
                <ul className="space-y-1.5">
                  {links.map(link => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-gray-600 hover:text-[#5CAFC5] transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center justify-between border-t border-gray-200 pt-6">
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, href: '#', color: 'hover:text-blue-600' },
                  { icon: Twitter, href: '#', color: 'hover:text-sky-500' },
                  { icon: Linkedin, href: '#', color: 'hover:text-blue-700' },
                  { icon: Youtube, href: '#', color: 'hover:text-red-600' },
                ].map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <a key={i} href={s.href} className={`text-gray-500 ${s.color} transition-colors`}>
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 mb-1">Healthcare professionals served</p>
              <p className="text-2xl font-black text-[#5CAFC5]">250,000+</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-800 text-gray-300 py-6 px-6">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-xs mb-2">
            Healthecareer is Europe's leading industry-sponsored portal for the Healthcare & Pharmaceutical sector, providing jobs, news, and resources.
          </p>
          <p className="text-xs mb-3">
            The information provided on Healthecareer.com is designed to support, not replace, professional medical advice.
          </p>
          <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 gap-2 border-t border-gray-700 pt-4">
            <p>Copyright © 2026 HEALTHECAREER LTD. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-[#5CAFC5] transition-colors">Privacy</Link>
              <Link href="/legal" className="hover:text-[#5CAFC5] transition-colors">Terms</Link>
              <Link href="/guidelines" className="hover:text-[#5CAFC5] transition-colors">Editorial</Link>
            </div>
          </div>
        </div>
      </footer>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-[#5CAFC5] text-white rounded-full w-11 h-11 flex items-center justify-center hover:bg-[#4a9fb5] transition-colors shadow-xl z-50"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}
