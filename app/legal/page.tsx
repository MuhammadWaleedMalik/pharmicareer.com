import PageLayout from '@/components/PageLayout';

export default function LegalPage() {
  return (
    <PageLayout title="Legal" subtitle="Terms, policies, and legal information" breadcrumb="Legal">
      <div className="max-w-3xl space-y-6">
        {[
          {
            title: 'Terms of Service',
            content: 'By accessing Healthecareer, you agree to these terms. You must not misuse our services, create false accounts, or post fraudulent job listings. We reserve the right to remove content or suspend accounts that violate our policies. Our platform is intended for legitimate healthcare employment purposes only.',
          },
          {
            title: 'Privacy Policy',
            content: 'We collect personal data (name, email, career information) to provide our recruitment services. Your data is processed under GDPR. We do not sell personal data to third parties. You may request data deletion at any time by contacting us. Data is retained for up to 3 years for active accounts.',
          },
          {
            title: 'Cookie Policy',
            content: 'We use essential cookies for platform functionality, analytics cookies to improve our service, and preference cookies to remember your settings. You can manage cookie preferences through your browser settings. Third-party analytics providers (e.g., Google Analytics) may set their own cookies.',
          },
          {
            title: 'Job Posting Policy',
            content: 'All jobs must be genuine, legitimate employment opportunities. Discriminatory job postings are prohibited. Employers must have legal authority to hire for posted positions. Misleading salary information or job requirements are grounds for immediate removal.',
          },
          {
            title: 'Limitation of Liability',
            content: 'Healthecareer acts as an intermediary between job seekers and employers. We do not guarantee employment outcomes or verify all employer claims beyond our standard review process. We are not liable for employment decisions made by either party.',
          },
        ].map((s, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl p-6 hover:border-[#5CAFC5]/50 transition-colors">
            <h3 className="font-bold text-gray-800 text-base mb-3 flex items-center gap-2">
              <span className="bg-[#5CAFC5]/10 text-[#5CAFC5] text-xs px-2 py-0.5 rounded-full">{i + 1}</span>
              {s.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">{s.content}</p>
          </div>
        ))}

        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
          <p className="text-xs text-gray-500">
            <strong>Healthecareer Ltd</strong> • Registered in England & Wales • Company No. 04829461<br />
            Registered office: 25 Kings Road, London, EC1A 1BB<br />
            Last updated: April 2026 • For legal enquiries: contact@pharmicareer.invalid
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
