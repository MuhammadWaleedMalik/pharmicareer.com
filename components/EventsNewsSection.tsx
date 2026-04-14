import Link from 'next/link';

export default function EventsNewsSection() {
  const events = [
    { title: 'HFpEF Drug Discovery & Development Summit 2026', date: '25 Jan 2026 – 27 Jan 2026' },
    { title: 'Pharmaceutical Manufacturing and Packaging Congress 2026', date: '20 Jun 2026 – 21 Jun 2026' },
    { title: 'Reuters Events: Pharma USA 2026', date: '28 Mar 2026 – 29 Mar 2026' },
    { title: 'Genomics and Precision Medicine Expo', date: '23 May 2026 – 24 May 2026' },
    { title: 'The Pharma Manufacturing Congress Annual Edition', date: '12 Jun 2026 – 13 Jun 2026' },
    { title: 'Working in and Around #MedComms 2026', date: '25 Sep 2026' },
  ];

  const news = [
    { title: 'Lone Star Funds Announces Agreement to Acquire Pharma Division', date: '06 Mar 2026' },
    { title: 'Number of Shares and Voting Rights — ADOCIA as of March 2026', date: '06 Mar 2026' },
    { title: 'GoodRx to Expand Employer-Sponsored Access to Zepbound', date: '06 Mar 2026' },
    { title: 'New England Journal Publishes Phase II Clinical Trial Results', date: '06 Mar 2026' },
    { title: 'NHS Announces Largest Recruitment Drive in Healthcare History', date: '05 Mar 2026' },
    { title: 'MHRA Fast-Tracks Approval for Novel Alzheimer\'s Compound', date: '04 Mar 2026' },
  ];

  return (
    <section className="mb-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-700 flex items-center gap-2">
            <span className="text-[#5CAFC5]">📅</span> Featured Events
          </h2>
          <Link href="/events" className="text-[#5CAFC5] hover:underline text-sm font-medium">
            more events »
          </Link>
        </div>

        <div className="h-1 bg-gradient-to-r from-[#5CAFC5] to-[#F8B22E] rounded mb-5" />

        <div className="flex gap-4">
          <div className="w-20 h-20 bg-gradient-to-br from-[#5CAFC5] to-[#4a9fb5] rounded-xl flex-shrink-0 flex items-center justify-center shadow-md">
            <div className="text-white text-center">
              <div className="text-[9px] font-bold uppercase tracking-wide">HEALTHE</div>
              <div className="text-lg font-black leading-tight">EVENTS</div>
            </div>
          </div>
          <div className="flex-1 space-y-3">
            {events.map((event, index) => (
              <div key={index}>
                <Link href="/events" className="text-[#5CAFC5] hover:underline font-medium text-sm leading-snug block">
                  {event.title}
                </Link>
                <p className="text-xs text-gray-500">{event.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-700 flex items-center gap-2">
            <span className="text-[#5CAFC5]">📰</span> Latest News
          </h2>
          <Link href="/press-releases" className="text-[#5CAFC5] hover:underline text-sm font-medium">
            more news »
          </Link>
        </div>

        <div className="h-1 bg-gradient-to-r from-[#5CAFC5] to-[#F8B22E] rounded mb-5" />

        <div className="flex gap-4">
          <div className="w-20 h-20 bg-gradient-to-br from-[#89898A] to-[#6b6b6c] rounded-xl flex-shrink-0 flex items-center justify-center shadow-md">
            <div className="text-white text-center">
              <div className="text-[9px] font-bold uppercase tracking-wide">INDUSTRY</div>
              <div className="text-lg font-black leading-tight">NEWS</div>
            </div>
          </div>
          <div className="flex-1 space-y-3">
            {news.map((item, index) => (
              <div key={index}>
                <Link href="/press-releases" className="text-[#5CAFC5] hover:underline font-medium text-sm leading-snug block">
                  {item.title}
                </Link>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
