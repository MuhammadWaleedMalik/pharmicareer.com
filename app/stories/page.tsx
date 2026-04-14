import PageLayout from '@/components/PageLayout';
import Image from 'next/image';
import Link from 'next/link';

const stories = [
  {
    title: 'UK outlines regulatory pathway for medicines manufactured in space',
    category: 'Regulatory',
    date: '14 Apr 2026',
    image: '/space-medicine.png',
    excerpt: 'The UK government has announced a world-leading framework for pharmaceutical production in microgravity environments, opening new frontiers for space-based drug development.',
    readTime: '5 min read',
  },
  {
    title: 'AI-powered drug discovery cuts clinical trial timelines by 40%',
    category: 'Technology',
    date: '12 Apr 2026',
    image: '/ai-clinical.png',
    excerpt: 'A new study from Cambridge reveals how machine learning models are dramatically shortening the time from compound discovery to Phase I trials.',
    readTime: '7 min read',
  },
  {
    title: 'NHS launches largest healthcare recruitment drive in history',
    category: 'Careers',
    date: '10 Apr 2026',
    image: '/hero-banner.png',
    excerpt: 'The National Health Service announces a historic recruitment initiative aiming to fill 75,000 healthcare positions across the UK by end of 2026.',
    readTime: '4 min read',
  },
  {
    title: 'Breakthrough Alzheimer\'s treatment receives MHRA fast-track approval',
    category: 'Research',
    date: '08 Apr 2026',
    image: '/ai-clinical.png',
    excerpt: 'A novel amyloid-clearing therapy developed by UK researchers has received expedited regulatory review, offering hope for millions of patients.',
    readTime: '6 min read',
  },
  {
    title: 'Global shortage of pharmacovigilance specialists prompts salary surge',
    category: 'Industry',
    date: '05 Apr 2026',
    image: '/hero-banner.png',
    excerpt: 'Demand for drug safety professionals has outpaced supply by 300%, with average salaries rising 25% in the past 12 months, according to new data.',
    readTime: '5 min read',
  },
  {
    title: 'EU strengthens clinical data transparency requirements for pharma',
    category: 'Compliance',
    date: '02 Apr 2026',
    image: '/space-medicine.png',
    excerpt: 'New European legislation mandates broader disclosure of clinical trial results, reshaping how pharmaceutical companies manage their data.',
    readTime: '4 min read',
  },
];

export default function StoriesPage() {
  return (
    <PageLayout
      title="Today's Stories"
      subtitle="The latest from the world of healthcare, pharmaceuticals, and life sciences"
      breadcrumb="News & Stories"
    >
      {/* Featured Story */}
      <div className="relative h-64 rounded-2xl overflow-hidden mb-8 shadow-xl group cursor-pointer">
        <Image src={stories[0].image} alt={stories[0].title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <span className="bg-[#F8B22E] text-white text-xs px-2.5 py-0.5 rounded-full font-semibold">{stories[0].category}</span>
          <h2 className="text-white text-2xl font-black mt-2 mb-1">{stories[0].title}</h2>
          <p className="text-white/70 text-sm">{stories[0].excerpt}</p>
          <div className="flex items-center gap-3 mt-2 text-white/50 text-xs">
            <span>{stories[0].date}</span>
            <span>•</span>
            <span>{stories[0].readTime}</span>
          </div>
        </div>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {stories.slice(1).map((story, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-[#5CAFC5] transition-all group cursor-pointer">
            <div className="relative h-44 overflow-hidden">
              <Image src={story.image} alt={story.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute top-3 left-3 bg-[#5CAFC5] text-white text-xs px-2.5 py-0.5 rounded-full font-semibold">{story.category}</span>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-800 text-sm mb-2 line-clamp-2 group-hover:text-[#5CAFC5] transition-colors">{story.title}</h3>
              <p className="text-gray-500 text-xs line-clamp-2 mb-3">{story.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{story.date}</span>
                <span>{story.readTime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link href="/articles" className="bg-[#5CAFC5] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#4a9fb5] transition-colors shadow-lg inline-block">
          View All Articles →
        </Link>
      </div>
    </PageLayout>
  );
}
