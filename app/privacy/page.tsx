import PageLayout from '@/components/PageLayout';

export default function PrivacyPage() {
  return (
    <PageLayout title="Privacy Policy" subtitle="How we collect, use, and protect your personal data" breadcrumb="Legal">
      <div className="max-w-3xl space-y-5">
        {[
          { h: 'Data We Collect', b: 'We collect information you provide when creating an account (name, email, profession, experience), information from your job applications (cover letters, profile data), and usage data (pages visited, searches performed) through cookies and analytics.' },
          { h: 'How We Use Your Data', b: 'Your data is used to facilitate job matching, send relevant job alerts, improve our platform, and comply with legal obligations. We do not sell your personal data to third parties under any circumstances.' },
          { h: 'Data Sharing', b: 'We share your application data with employers only when you apply to their job postings. We may share anonymised, aggregated data with partners for research purposes. We use trusted third-party services (hosting, analytics) who are bound by data processing agreements.' },
          { h: 'Your Rights (GDPR)', b: 'You have the right to access, correct, delete, or port your personal data. You may withdraw consent at any time. To exercise your rights, contact contact@pharmicareer.invalid. We respond to all requests within 30 days.' },
          { h: 'Data Retention', b: 'Active account data is retained for the duration of your account. After deletion, we retain anonymised records for 3 years for security purposes. Application data is retained for 2 years.' },
          { h: 'Security', b: 'We use industry-standard encryption (TLS 1.3), bcrypt password hashing, and regular security audits to protect your data. We have a 24-hour breach notification policy.' },
        ].map((s, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl p-5 hover:border-[#5CAFC5]/40 transition-colors">
            <h3 className="font-bold text-gray-800 mb-2">{s.h}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{s.b}</p>
          </div>
        ))}
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-xs text-gray-500">
          Last updated: April 2026 • Contact: contact@pharmicareer.invalid • ICO Registration: ZA123456
        </div>
      </div>
    </PageLayout>
  );
}
