import PageLayout from '@/components/PageLayout';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  const team = [
    { name: 'Dr. Helen Marsh', role: 'Chief Executive Officer', specialty: 'Healthcare Strategy', exp: '20+ years' },
    { name: 'James Thornton', role: 'Chief Technology Officer', specialty: 'Health IT, AI', exp: '15+ years' },
    { name: 'Sarah Mitchell', role: 'Head of Recruitment', specialty: 'Pharma & Biotech Talent', exp: '18+ years' },
    { name: 'Prof. David Lee', role: 'Medical Advisor', specialty: 'Clinical Research', exp: '25+ years' },
  ];

  const values = [
    { icon: '🎯', title: 'Precision Matching', desc: 'We connect the right talent to the right opportunity, every time.' },
    { icon: '🔒', title: 'Trust & Integrity', desc: 'Our platform is built on transparency and honest practices.' },
    { icon: '🌍', title: 'Global Reach', desc: 'Operating across 45 countries with deep local market expertise.' },
    { icon: '💡', title: 'Innovation First', desc: 'Embracing AI and technology to create better career outcomes.' },
  ];

  return (
    <PageLayout title="About Healthecareer" subtitle="25 years of connecting healthcare talent with world-class employers" breadcrumb="About">
      {/* Hero */}
      <div className="relative h-64 rounded-2xl overflow-hidden mb-10 shadow-xl">
        <Image src="/hero-banner.png" alt="About Healthecareer" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#5CAFC5]/90 via-[#5CAFC5]/60 to-transparent" />
        <div className="absolute inset-0 flex items-center px-10">
          <div className="text-white max-w-lg">
            <h2 className="text-3xl font-black mb-3">Powering Healthcare Careers Since 2001</h2>
            <p className="text-white/80">We are Europe's leading healthcare and pharmaceutical job portal, serving professionals and employers across 45 countries with unmatched precision and care.</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-10">
        {[
          { num: '25', label: 'Years Experience', icon: '📅' },
          { num: '250K+', label: 'Placements Made', icon: '👥' },
          { num: '45', label: 'Countries', icon: '🌍' },
          { num: '3,200+', label: 'Partner Companies', icon: '🤝' },
        ].map((s, i) => (
          <div key={i} className="text-center bg-gradient-to-br from-[#5CAFC5]/10 to-white border border-[#5CAFC5]/20 rounded-2xl p-5 hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className="text-2xl font-black text-[#5CAFC5]">{s.num}</div>
            <div className="text-xs text-gray-600 font-medium">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Mission */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white mb-10 shadow-xl">
        <h2 className="text-2xl font-black mb-4 flex items-center gap-2"><span className="text-[#5CAFC5]">🎯</span> Our Mission</h2>
        <p className="text-gray-300 leading-relaxed text-base mb-4">
          Healthecareer was founded with a single purpose: to make it easier for healthcare professionals to find meaningful careers and for employers to discover exceptional talent. Over 25 years, we have grown from a small pharmaceutical job board into the most trusted healthcare career platform in Europe.
        </p>
        <p className="text-gray-300 leading-relaxed text-base">
          We believe that when the right person finds the right role, patients ultimately benefit. That belief drives every feature we build, every partnership we form, and every candidate we serve.
        </p>
      </div>

      {/* Values */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2"><span className="text-[#5CAFC5]">💫</span> Our Values</h2>
      <div className="h-1 bg-gradient-to-r from-[#5CAFC5] to-[#F8B22E] rounded mb-6" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {values.map((v, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl p-5 text-center hover:border-[#5CAFC5] hover:shadow-lg transition-all">
            <div className="text-4xl mb-3">{v.icon}</div>
            <h3 className="font-bold text-gray-800 text-sm mb-1">{v.title}</h3>
            <p className="text-gray-500 text-xs">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* Team */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2"><span className="text-[#5CAFC5]">👥</span> Leadership Team</h2>
      <div className="h-1 bg-gradient-to-r from-[#5CAFC5] to-[#F8B22E] rounded mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {team.map((t, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl p-5 text-center hover:border-[#5CAFC5] hover:shadow-lg transition-all">
            <div className="bg-gradient-to-br from-[#5CAFC5] to-[#4a9fb5] w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-black text-xl">
              {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <h3 className="font-bold text-gray-800 text-sm">{t.name}</h3>
            <p className="text-[#5CAFC5] text-xs font-medium mt-0.5">{t.role}</p>
            <p className="text-gray-400 text-xs mt-1">{t.specialty}</p>
            <p className="text-gray-500 text-xs">{t.exp}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] rounded-2xl p-8 text-center text-white shadow-xl">
        <h3 className="text-2xl font-black mb-2">Ready to Join Healthecareer?</h3>
        <p className="text-white/80 mb-6 max-w-md mx-auto text-sm">Whether you're searching for your next role or seeking exceptional healthcare talent, we're here to help.</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/find-job" className="bg-white text-[#5CAFC5] px-6 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-md text-sm">Find a Job</Link>
          <Link href="/post-job" className="bg-[#F8B22E] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#e5a327] transition-colors shadow-md text-sm">Post a Job</Link>
        </div>
      </div>
    </PageLayout>
  );
}
