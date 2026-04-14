import Link from 'next/link';
import Image from 'next/image';

export default function ArticlesSection() {
  const articles = [
    {
      title: 'What are the biggest recruitment fraud risks facing you in 2026?',
      date: '12-Feb-2026',
      image: '/hero-banner.png',
      tag: 'Career Advice',
    },
    {
      title: 'AI in Clinical Trials: Use Cases, Benefits & What\'s Next in Healthcare Research',
      date: '05-Feb-2026',
      image: '/ai-clinical.png',
      tag: 'Technology',
      featured: true,
    },
    {
      title: 'Key Clinical Research Roles Every Life Sciences Professional Should Know',
      date: '27-Nov-2025',
      image: '/hero-banner.png',
      tag: 'Industry',
    },
    {
      title: 'UK Biobank and Its Growing Importance in the Future of UK Life Sciences',
      date: '25-Nov-2025',
      image: '/space-medicine.png',
      tag: 'Research',
    },
    {
      title: 'The Best Networking Strategies for Senior Professionals in Life Sciences',
      date: '20-Nov-2025',
      image: '/ai-clinical.png',
      tag: 'Career Advice',
    },
    {
      title: '7 Key Steps to a Successful Drug Launch Strategy in 2025',
      date: '30-Sep-2025',
      image: '/hero-banner.png',
      tag: 'Strategy',
    },
  ];

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-700 flex items-center gap-2">
          <span className="text-[#5CAFC5]">📰</span> Articles
        </h2>
        <Link href="/articles" className="text-[#5CAFC5] hover:underline text-sm font-medium">
          more articles »
        </Link>
      </div>

      <div className="h-1 bg-gradient-to-r from-[#5CAFC5] to-[#F8B22E] rounded mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, index) => (
          <Link key={index} href="/articles" className="group block cursor-pointer rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="relative h-44 overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute top-2 left-2 bg-[#F8B22E] text-white text-xs px-2 py-0.5 rounded-full font-medium">
                {article.tag}
              </span>
              {article.featured && (
                <span className="absolute top-2 right-2 bg-[#5CAFC5] text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  ⭐ Featured
                </span>
              )}
            </div>
            <div className="bg-gray-700 text-white p-4 group-hover:bg-gray-800 transition-colors">
              <h3 className="font-semibold text-sm mb-2 line-clamp-2 leading-snug">{article.title}</h3>
              <p className="text-xs text-gray-400">{article.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
