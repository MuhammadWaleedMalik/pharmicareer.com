import PageLayout from '@/components/PageLayout';

const events = [
  {
    title: 'HFpEF Drug Discovery & Development Summit 2026',
    date: '25 Jan 2026 – 27 Jan 2026',
    location: 'London, UK',
    type: 'Conference',
    description: 'Europe\'s leading summit on heart failure drug development, bringing together cardiologists, pharmacologists, and biotech investors.',
    attending: 850,
  },
  {
    title: 'Pharmaceutical Manufacturing & Packaging Congress',
    date: '20 Jun 2026 – 21 Jun 2026',
    location: 'Berlin, Germany',
    type: 'Conference',
    description: 'Comprehensive coverage of the latest advances in pharmaceutical manufacturing technology, automation, and quality systems.',
    attending: 1200,
  },
  {
    title: 'Reuters Events: Pharma USA 2026',
    date: '28 Mar 2026 – 29 Mar 2026',
    location: 'Philadelphia, USA',
    type: 'Summit',
    description: 'The flagship North American pharmaceutical strategy summit, featuring C-suite leaders from the world\'s top 20 pharma companies.',
    attending: 2000,
  },
  {
    title: 'Genomics and Precision Medicine Expo',
    date: '23 May 2026 – 24 May 2026',
    location: 'Cambridge, UK',
    type: 'Expo',
    description: 'Showcasing the latest breakthroughs in genomic medicine, CRISPR technology, and personalised treatment approaches.',
    attending: 600,
  },
  {
    title: 'Working in and Around #MedComms',
    date: '25 Sep 2026',
    location: 'Virtual',
    type: 'Webinar',
    description: 'A one-day virtual event exploring careers in medical communications, including writing, strategy, and digital health content.',
    attending: 450,
  },
  {
    title: 'Healthecareer Annual Job Fair & Networking',
    date: '15 Oct 2026',
    location: 'Manchester, UK',
    type: 'Job Fair',
    description: 'Our flagship annual recruitment event connecting 200+ healthcare employers with thousands of qualified professionals.',
    attending: 3500,
  },
];

const typeColors: Record<string, string> = {
  Conference: 'bg-[#5CAFC5]/10 text-[#5CAFC5]',
  Summit: 'bg-purple-100 text-purple-600',
  Expo: 'bg-green-100 text-green-600',
  Webinar: 'bg-blue-100 text-blue-600',
  'Job Fair': 'bg-[#F8B22E]/10 text-[#F8B22E]',
};

export default function EventsPage() {
  return (
    <PageLayout
      title="Events & Conferences"
      subtitle="Stay connected with the latest healthcare and pharmaceutical events worldwide"
      breadcrumb="Events"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {events.map((event, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl p-5 hover:border-[#5CAFC5] hover:shadow-lg transition-all group bg-white">
            <div className="flex items-start justify-between mb-3">
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${typeColors[event.type] || 'bg-gray-100 text-gray-600'}`}>
                {event.type}
              </span>
              <span className="text-xs text-gray-400">👥 {event.attending.toLocaleString()} attending</span>
            </div>
            <h3 className="font-bold text-gray-800 text-base mb-1 group-hover:text-[#5CAFC5] transition-colors">{event.title}</h3>
            <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
              <span>📅 {event.date}</span>
              <span>•</span>
              <span>📍 {event.location}</span>
            </div>
            <p className="text-sm text-gray-600 mb-4">{event.description}</p>
            <button className="w-full bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] text-white py-2 rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
              Register Interest
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] rounded-2xl p-8 text-white text-center shadow-xl">
        <h3 className="text-xl font-black mb-2">Hosting a Healthcare Event?</h3>
        <p className="text-white/80 mb-4 text-sm">List your conference, webinar, or summit on Healthecareer and reach 48,000+ professionals.</p>
        <button className="bg-white text-[#5CAFC5] px-6 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-md">
          Submit Your Event
        </button>
      </div>
    </PageLayout>
  );
}
