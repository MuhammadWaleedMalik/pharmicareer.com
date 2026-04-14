import PageLayout from '@/components/PageLayout';

const companies = [
  { name: 'AstraZeneca', sector: 'Biopharmaceutical', employees: '83,000+', hq: 'Cambridge, UK', specialty: 'Oncology, Cardiovascular, Respiratory' },
  { name: 'GlaxoSmithKline', sector: 'Pharmaceutical', employees: '68,000+', hq: 'Brentford, UK', specialty: 'Vaccines, Oncology, Immune Inflammatory' },
  { name: 'Novartis', sector: 'Pharmaceutical', employees: '105,000+', hq: 'Basel, Switzerland', specialty: 'Cardiovascular, Dermatology, Neuroscience' },
  { name: 'Roche', sector: 'Diagnostics & Pharma', employees: '101,000+', hq: 'Basel, Switzerland', specialty: 'Oncology, Immunology, Neurology' },
  { name: 'IQVIA', sector: 'CRO / Data Science', employees: '87,000+', hq: 'Durham, USA', specialty: 'Clinical Research, Real World Data' },
  { name: 'PAREXEL', sector: 'CRO', employees: '21,000+', hq: 'Durham, USA', specialty: 'Clinical Development, Regulatory, Market Access' },
  { name: 'Syneos Health', sector: 'CRO', employees: '24,000+', hq: 'Morrisville, USA', specialty: 'Full-service Clinical Development' },
  { name: 'Pfizer Inc.', sector: 'Pharmaceutical', employees: '79,000+', hq: 'New York, USA', specialty: 'Vaccines, Oncology, Internal Medicine' },
  { name: 'Medtronic', sector: 'Medical Devices', employees: '95,000+', hq: 'Dublin, Ireland', specialty: 'Cardiac, Neuroscience, Surgical' },
  { name: 'Johnson & Johnson', sector: 'Healthcare', employees: '152,000+', hq: 'New Brunswick, USA', specialty: 'Consumer Health, MedTech, Pharma' },
  { name: 'Bayer AG', sector: 'Pharmaceutical', employees: '100,000+', hq: 'Leverkusen, Germany', specialty: 'Cardiovascular, Oncology, Radiology' },
  { name: 'Sanofi', sector: 'Pharmaceutical', employees: '91,000+', hq: 'Paris, France', specialty: 'Rare Diseases, Vaccines, Immunology' },
];

export default function DirectoryPage() {
  const sectors = [...new Set(companies.map(c => c.sector))];

  return (
    <PageLayout
      title="Company Directory"
      subtitle="Explore leading healthcare and pharmaceutical employers on Healthecareer"
      breadcrumb="Directory"
    >
      {/* Search */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search companies..."
          className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#5CAFC5] text-sm"
        />
        <button className="bg-[#5CAFC5] text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#4a9fb5] transition-colors">
          Search
        </button>
      </div>

      {/* Sector tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button className="px-3 py-1 rounded-full bg-[#5CAFC5] text-white text-xs font-medium">All</button>
        {sectors.map(s => (
          <button key={s} className="px-3 py-1 rounded-full border border-gray-200 text-gray-600 text-xs font-medium hover:border-[#5CAFC5] hover:text-[#5CAFC5] transition-colors">
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {companies.map((c, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl p-5 hover:border-[#5CAFC5] hover:shadow-lg transition-all group bg-white">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-[#5CAFC5]/10 w-12 h-12 rounded-xl flex items-center justify-center text-2xl">
                🏢
              </div>
              <div>
                <h3 className="font-bold text-gray-800 group-hover:text-[#5CAFC5] transition-colors">{c.name}</h3>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{c.sector}</span>
              </div>
            </div>
            <div className="space-y-1 text-xs text-gray-500">
              <div>📍 {c.hq}</div>
              <div>👥 {c.employees} employees</div>
              <div>🔬 {c.specialty}</div>
            </div>
            <button className="w-full mt-4 border border-[#5CAFC5] text-[#5CAFC5] py-2 rounded-xl text-xs font-semibold hover:bg-[#5CAFC5] hover:text-white transition-colors">
              View Jobs
            </button>
          </div>
        ))}
      </div>
    </PageLayout>
  );
}
