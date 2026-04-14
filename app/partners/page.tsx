import PageLayout from '@/components/PageLayout';
import Image from 'next/image';
import Link from 'next/link';

const partners = [
  { name: 'BioNTech SE', description: 'Global leader in mRNA technology and biopharmaceutical research.', category: 'Biotech', logo: '🧬' },
  { name: 'Pfizer Inc.', description: 'World-renowned pharmaceutical company focused on innovative healthcare.', category: 'Pharma', logo: '💊' },
  { name: 'NHS England', description: 'The National Health Service, providing comprehensive healthcare across England.', category: 'Healthcare', logo: '🏥' },
  { name: 'AstraZeneca', description: 'Global science-led biopharmaceutical company at the forefront of medicine.', category: 'Pharma', logo: '🔬' },
  { name: 'Roche Diagnostics', description: 'Pioneer in personalised healthcare and diagnostics worldwide.', category: 'Diagnostics', logo: '🩺' },
  { name: 'Novartis', description: 'Innovative medicines company transforming the practice of medicine.', category: 'Pharma', logo: '⚕️' },
  { name: 'Medtronic', description: 'Global leader in medical device technology and therapies.', category: 'MedTech', logo: '💉' },
  { name: 'IQVIA', description: 'Human data science leader connecting intelligence for clinical research.', category: 'CRO', logo: '📊' },
  { name: 'PAREXEL', description: 'A leading global biopharmaceutical services organisation.', category: 'CRO', logo: '🧪' },
];

const mediaPartners = [
  { name: 'The Lancet', type: 'Medical Journal', desc: 'One of the world\'s most prestigious medical journals.' },
  { name: 'BMJ', type: 'Medical Journal', desc: 'British Medical Journal, a leading general medical publication.' },
  { name: 'Reuters Health', type: 'News Media', desc: 'Trusted global healthcare and life sciences news.' },
  { name: 'Healthcare IT News', type: 'Digital Media', desc: 'Leading publication for healthcare information technology.' },
];

export default function PartnersPage() {
  return (
    <PageLayout
      title="Our Partners"
      subtitle="Building a stronger healthcare ecosystem together"
      breadcrumb="Partners"
    >
      {/* Hero Banner */}
      <div className="relative h-56 rounded-2xl overflow-hidden mb-10 shadow-xl">
        <Image src="/hero-banner.png" alt="Partners" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#5CAFC5]/90 to-[#5CAFC5]/40" />
        <div className="absolute inset-0 flex items-center px-10">
          <div className="text-white">
            <h2 className="text-3xl font-black mb-2">25+ Years of Trusted Partnerships</h2>
            <p className="text-white/80 max-w-xl">We collaborate with leading healthcare, pharmaceutical, and life sciences organisations globally.</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-10">
        {[
          { num: '120+', label: 'Global Partners', icon: '🌍' },
          { num: '45', label: 'Countries', icon: '📍' },
          { num: '£2.4B', label: 'Partner Value', icon: '💰' },
          { num: '99%', label: 'Satisfaction Rate', icon: '⭐' },
        ].map((s, i) => (
          <div key={i} className="bg-gradient-to-br from-[#5CAFC5]/10 to-white border border-[#5CAFC5]/20 rounded-2xl p-5 text-center hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-1">{s.icon}</div>
            <div className="text-2xl font-black text-[#5CAFC5]">{s.num}</div>
            <div className="text-xs text-gray-600 font-medium">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Industry Partners */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
        <span className="text-[#5CAFC5]">🤝</span> Industry Partners
      </h2>
      <div className="h-1 bg-gradient-to-r from-[#5CAFC5] to-[#F8B22E] rounded mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {partners.map((p, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl p-5 hover:border-[#5CAFC5] hover:shadow-lg transition-all group bg-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-3xl bg-[#5CAFC5]/10 p-2.5 rounded-xl">{p.logo}</div>
              <div>
                <h3 className="font-bold text-gray-800 group-hover:text-[#5CAFC5] transition-colors">{p.name}</h3>
                <span className="text-xs bg-[#F8B22E]/20 text-[#F8B22E] px-2 py-0.5 rounded-full font-medium">{p.category}</span>
              </div>
            </div>
            <p className="text-sm text-gray-600">{p.description}</p>
          </div>
        ))}
      </div>

      {/* Media Partners */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
        <span className="text-[#5CAFC5]">📰</span> Media Partners
      </h2>
      <div className="h-1 bg-gradient-to-r from-[#5CAFC5] to-[#F8B22E] rounded mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {mediaPartners.map((p, i) => (
          <div key={i} className="flex items-start gap-4 border border-gray-200 rounded-2xl p-5 hover:border-[#5CAFC5] hover:shadow-md transition-all">
            <div className="text-2xl bg-gray-100 p-2.5 rounded-xl">📄</div>
            <div>
              <h3 className="font-bold text-gray-800">{p.name}</h3>
              <span className="text-xs text-[#5CAFC5] font-medium">{p.type}</span>
              <p className="text-sm text-gray-600 mt-1">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Become a Partner CTA */}
      <div className="bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] rounded-2xl p-8 text-center text-white shadow-xl">
        <h3 className="text-2xl font-black mb-2">Become a Healthecareer Partner</h3>
        <p className="text-white/80 mb-6 max-w-xl mx-auto">Join our growing ecosystem of healthcare innovators and connect with thousands of professionals and employers.</p>
        <Link href="/contact" className="bg-white text-[#5CAFC5] px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-md inline-block">
          Get in Touch
        </Link>
      </div>
    </PageLayout>
  );
}
