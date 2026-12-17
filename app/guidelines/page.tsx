import PageLayout from '@/components/PageLayout';

export default function GuidelinesPage() {
  const sections = [
    {
      title: '1. Editorial Independence',
      content: 'Pharmicareer maintains complete editorial independence from commercial interests. Advertisers and partners do not influence editorial content. All editorial decisions are made solely by our editorial team.',
    },
    {
      title: '2. Accuracy & Verification',
      content: 'All factual claims must be supported by credible, verifiable sources. We cite peer-reviewed journals, NHS/MHRA/EMA publications, official press releases, and reputable news organisations. Statistics must include their source and date.',
    },
    {
      title: '3. Expert Contributors',
      content: 'We welcome contributions from qualified healthcare professionals, researchers, and industry experts. All contributors must disclose conflicts of interest. Credentials are verified before publication.',
    },
    {
      title: '4. Corrections Policy',
      content: 'We correct factual errors promptly. Significant corrections are published transparently with a clear explanation. We do not delete published content without explanation.',
    },
    {
      title: '5. Diversity & Inclusion',
      content: 'We are committed to representing diverse voices across gender, ethnicity, speciality, and career stage. We actively seek contributions from underrepresented groups in healthcare.',
    },
    {
      title: '6. Sponsored Content',
      content: 'Sponsored content, advertorial material, and partner content is always clearly labelled as such. This content undergoes the same fact-checking standards as editorial content.',
    },
  ];

  return (
    <PageLayout title="Editorial Guidelines" subtitle="Our commitment to accurate, trustworthy healthcare content" breadcrumb="About">
      <div className="max-w-3xl">
        <div className="bg-[#5CAFC5]/5 border border-[#5CAFC5]/20 rounded-2xl p-6 mb-8">
          <p className="text-gray-700 leading-relaxed">
            Pharmicareer is committed to producing high-quality, accurate, and impartial editorial content across all our publications. These guidelines govern all content published on our platform, whether by our internal team or external contributors.
          </p>
        </div>

        <div className="space-y-4">
          {sections.map((s, i) => (
            <div key={i} className="border border-gray-200 rounded-2xl p-5 hover:border-[#5CAFC5]/50 transition-colors">
              <h3 className="font-bold text-gray-800 mb-2 text-base">{s.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-gray-50 rounded-2xl p-4 border border-gray-200">
          <p className="text-xs text-gray-500">Last updated: April 2026. For editorial enquiries, use the <a href="/contact" className="underline">contact page</a></p>
        </div>
      </div>
    </PageLayout>
  );
}
