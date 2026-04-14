import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

export default function JobsSection() {
  const jobCategories = [
    { title: 'CRA Jobs', href: '/find-job?search=CRA' },
    { title: 'Health Economics Jobs', href: '/find-job?search=Health+Economics' },
    { title: 'Biostats Jobs', href: '/find-job?search=Biostatistics' },
    { title: 'Medical Communication Jobs', href: '/find-job?search=Medical+Communications' },
    { title: 'Regulatory Affairs Jobs', href: '/find-job?search=Regulatory+Affairs' },
    { title: 'Pharma Sales Jobs', href: '/find-job?search=Pharma+Sales' },
    { title: 'Clinical Project Manager Jobs', href: '/find-job?search=Clinical+Project+Manager' },
    { title: 'Medical Writer Jobs', href: '/find-job?search=Medical+Writer' },
    { title: 'Medical Affairs Jobs', href: '/find-job?search=Medical+Affairs' },
    { title: 'Medical Advisor Jobs', href: '/find-job?search=Medical+Advisor' },
    { title: 'Pharmacovigilance Jobs', href: '/find-job?search=Pharmacovigilance' },
    { title: 'Drug Safety Jobs', href: '/find-job?search=Drug+Safety' },
  ];

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-700 flex items-center gap-2">
          <span className="text-[#5CAFC5]">🔍</span> Browse by Job Category
        </h2>
        <Link href="/find-job" className="text-[#5CAFC5] hover:underline text-sm font-medium">
          view all jobs »
        </Link>
      </div>

      <div className="h-1 bg-gradient-to-r from-[#5CAFC5] to-[#F8B22E] rounded mb-6" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {jobCategories.map((category, index) => (
          <Link
            key={index}
            href={category.href}
            className="flex items-center gap-2 text-gray-700 hover:text-[#5CAFC5] transition-colors group border border-gray-100 hover:border-[#5CAFC5]/30 rounded-xl p-3 hover:bg-[#5CAFC5]/5 hover:shadow-sm"
          >
            <ExternalLink className="w-4 h-4 text-[#5CAFC5] flex-shrink-0" />
            <span className="text-sm font-medium">{category.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
