import PageLayout from '@/components/PageLayout';
import Image from 'next/image';

const releases = [
  {
    title: 'Healthecareer Celebrates 25 Years of Connecting Healthcare Talent',
    date: '14 Apr 2026',
    org: 'Healthecareer Ltd',
    excerpt: 'We are proud to announce a quarter-century of dedicated service to the healthcare and pharmaceutical recruitment industry, having placed over 250,000 professionals worldwide.',
  },
  {
    title: 'BioNTech and Healthecareer Partner on Talent Pipeline Initiative',
    date: '10 Apr 2026',
    org: 'BioNTech SE',
    excerpt: 'A new strategic partnership will create accelerated hiring pathways for RNA technology specialists across Europe and North America.',
  },
  {
    title: 'Lone Star Funds Announces Agreement to Acquire Major Pharma Division',
    date: '06 Mar 2026',
    org: 'Lone Star Funds',
    excerpt: 'The acquisition signals growing private equity interest in pharmaceutical services and is expected to create over 3,000 new positions.',
  },
  {
    title: 'Number of Shares and Voting Rights - ADOCIA as of March 2026',
    date: '06 Mar 2026',
    org: 'ADOCIA',
    excerpt: 'Official regulatory disclosure of share capital structure and voting rights in accordance with AMF requirements.',
  },
  {
    title: 'GoodRx to Expand Employer-Sponsored Access to Zepbound',
    date: '06 Mar 2026',
    org: 'GoodRx',
    excerpt: 'GoodRx announces an expanded employer benefits program providing subsidised access to the GLP-1 weight management medication Zepbound.',
  },
  {
    title: 'New England Journal of Medicine Publishes Phase II Trial Results',
    date: '06 Mar 2026',
    org: 'NEJM',
    excerpt: 'Landmark Phase II results demonstrate significant efficacy data for a novel oncology compound with breakthrough therapy designation.',
  },
];

export default function PressReleasesPage() {
  return (
    <PageLayout
      title="Press Releases"
      subtitle="Official announcements from Healthecareer and our industry partners"
      breadcrumb="News"
    >
      <div className="relative h-48 rounded-2xl overflow-hidden mb-8 shadow-xl">
        <Image src="/hero-banner.png" alt="Press Releases" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/40" />
        <div className="absolute inset-0 flex items-center px-8">
          <div className="text-white">
            <h2 className="text-3xl font-black mb-1">Industry News & Releases</h2>
            <p className="text-white/70 text-sm">Stay informed with the latest official communications</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {releases.map((r, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl p-6 hover:border-[#5CAFC5] hover:shadow-lg transition-all group cursor-pointer bg-white">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-[#5CAFC5]/10 text-[#5CAFC5] text-xs px-2.5 py-0.5 rounded-full font-medium">{r.org}</span>
                  <span className="text-xs text-gray-400">{r.date}</span>
                </div>
                <h3 className="font-bold text-gray-800 text-base mb-2 group-hover:text-[#5CAFC5] transition-colors">{r.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{r.excerpt}</p>
              </div>
              <div className="flex-shrink-0 w-1 h-16 bg-gradient-to-b from-[#5CAFC5] to-[#F8B22E] rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
