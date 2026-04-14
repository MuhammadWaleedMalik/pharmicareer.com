import PageLayout from '@/components/PageLayout';
import Image from 'next/image';
import Link from 'next/link';

const articles = [
  {
    title: 'What are the biggest recruitment fraud risks facing you in 2026?',
    date: '12 Feb 2026',
    author: 'Dr. Sarah Mitchell',
    category: 'Career Advice',
    image: '/hero-banner.png',
    readTime: '5 min',
    excerpt: 'As AI-generated CVs and deepfake interviews become more common, hiring managers must evolve their verification processes. We explore the 5 highest-risk fraud vectors in healthcare recruitment.',
  },
  {
    title: 'AI in Clinical Trials: Use Cases, Benefits & What\'s Next',
    date: '05 Feb 2026',
    author: 'James Thornton',
    category: 'Technology',
    image: '/ai-clinical.png',
    readTime: '8 min',
    excerpt: 'From patient matching to adverse event detection, artificial intelligence is revolutionising every phase of the clinical trial process. Here\'s a comprehensive overview of current capabilities.',
    featured: true,
  },
  {
    title: 'Key Clinical Research Roles Every Life Sciences Professional Should Know',
    date: '27 Nov 2025',
    author: 'Emily Crawford',
    category: 'Industry',
    image: '/hero-banner.png',
    readTime: '6 min',
    excerpt: 'A comprehensive guide to clinical research job titles, responsibilities, and career progression pathways in the pharmaceutical and biotech sectors.',
  },
  {
    title: 'UK Biobank and Its Growing Importance in Life Sciences',
    date: '25 Nov 2025',
    author: 'Prof. David Lee',
    category: 'Research',
    image: '/space-medicine.png',
    readTime: '7 min',
    excerpt: 'The UK Biobank now holds data on half a million participants. We examine its transformative impact on drug discovery and genetic research across Europe.',
  },
  {
    title: 'The Best Networking Strategies for Senior Professionals',
    date: '20 Nov 2025',
    author: 'Rachel Harmon',
    category: 'Career Advice',
    image: '/ai-clinical.png',
    readTime: '5 min',
    excerpt: 'Senior level networking requires a completely different approach from graduate networking. These evidence-based strategies are tailored for VP and Director level healthcare executives.',
  },
  {
    title: '7 Key Steps to a Successful Drug Launch Strategy in 2025',
    date: '30 Sep 2025',
    author: 'Tom Bradley',
    category: 'Strategy',
    image: '/hero-banner.png',
    readTime: '9 min',
    excerpt: 'Launching a pharmaceutical product in today\'s complex market requires meticulous planning across regulatory, commercial, and patient access dimensions.',
  },
];

export default function ArticlesPage() {
  const categories = ['All', 'Career Advice', 'Technology', 'Research', 'Industry', 'Strategy'];

  return (
    <PageLayout
      title="Articles & Insights"
      subtitle="Expert analysis, career guidance, and industry intelligence from our editorial team"
      breadcrumb="Resources"
    >
      {/* Featured Article */}
      {articles.filter(a => a.featured).map((a, i) => (
        <div key={i} className="relative h-64 rounded-2xl overflow-hidden mb-8 shadow-xl group cursor-pointer">
          <Image src={a.image} alt={a.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 flex items-center px-8">
            <div className="text-white max-w-lg">
              <span className="bg-[#F8B22E] text-white text-xs px-2.5 py-0.5 rounded-full font-semibold mb-3 inline-block">⭐ Featured</span>
              <h2 className="text-2xl font-black mb-2">{a.title}</h2>
              <p className="text-white/70 text-sm mb-3">{a.excerpt}</p>
              <div className="flex items-center gap-3 text-white/50 text-xs">
                <span>By {a.author}</span><span>•</span><span>{a.date}</span><span>•</span><span>{a.readTime} read</span>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(cat => (
          <button key={cat} className="px-4 py-1.5 rounded-full border border-[#5CAFC5] text-[#5CAFC5] text-xs font-medium hover:bg-[#5CAFC5] hover:text-white transition-colors">
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {articles.filter(a => !a.featured).map((a, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#5CAFC5] transition-all group cursor-pointer">
            <div className="relative h-44">
              <Image src={a.image} alt={a.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute top-3 left-3 bg-[#5CAFC5] text-white text-xs px-2.5 py-0.5 rounded-full font-semibold">{a.category}</span>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-800 text-sm mb-2 line-clamp-2 group-hover:text-[#5CAFC5] transition-colors">{a.title}</h3>
              <p className="text-gray-500 text-xs line-clamp-2 mb-3">{a.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-gray-400 border-t pt-2">
                <span>By {a.author}</span>
                <span>{a.readTime} read</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
