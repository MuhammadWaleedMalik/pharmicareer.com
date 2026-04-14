import PageLayout from '@/components/PageLayout';
import Link from 'next/link';

export default function ContributePage() {
  return (
    <PageLayout title="Contribute" subtitle="Share your expertise with the Healthecareer community" breadcrumb="Community">
      <div className="max-w-3xl">
        <div className="bg-gradient-to-br from-[#5CAFC5]/10 to-[#F8B22E]/5 border border-[#5CAFC5]/20 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Write for Healthecareer</h2>
          <p className="text-gray-600 mb-4">We welcome contributions from healthcare professionals, recruiters, academic researchers, and industry experts. Share your insights with 48,000+ readers.</p>
          <div className="grid grid-cols-3 gap-4">
            {['Articles & Features', 'Career Guides', 'Industry Analysis'].map(t => (
              <div key={t} className="bg-white rounded-xl p-4 text-center border border-[#5CAFC5]/20 hover:shadow-md transition-shadow">
                <div className="text-2xl mb-1">✍️</div>
                <p className="text-sm font-semibold text-gray-700">{t}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 mb-8">
          {[
            { title: 'What We Accept', items: ['Original research and data-backed analysis', 'Career development guides for healthcare professionals', 'Industry trend reports and market commentary', 'Expert opinion pieces on regulatory, clinical, or pharma topics'] },
            { title: 'What We Don\'t Accept', items: ['Purely promotional content or sponsored articles without disclosure', 'Content without factual backing or proper citations', 'Duplicate or previously published work', 'Anything unrelated to healthcare, pharma, or life sciences'] },
          ].map((section, i) => (
            <div key={i} className="border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-gray-800 mb-3">{section.title}</h3>
              <ul className="space-y-1">
                {section.items.map((item, j) => (
                  <li key={j} className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="text-[#5CAFC5] mt-0.5">→</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-gray-900 rounded-2xl p-6 text-center text-white">
          <h3 className="font-bold text-lg mb-2">Ready to Submit?</h3>
          <p className="text-gray-400 text-sm mb-4">Send your pitch or completed article to our editorial team</p>
          <Link href="/contact" className="bg-[#5CAFC5] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#4a9fb5] transition-colors inline-block text-sm">
            Submit Your Contribution
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
