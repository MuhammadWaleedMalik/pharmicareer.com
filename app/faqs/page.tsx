'use client';

import { useState } from 'react';
import PageLayout from '@/components/PageLayout';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: 'How do I create a Job Seeker account?',
    a: 'Click "Sign Up" in the navigation and select the "Job Seeker" tab. Fill in your details including your name, email, profession, and experience. Your account will be active immediately.',
    category: 'Account',
  },
  {
    q: 'How do I post a job as an Employer?',
    a: 'Register as an Employer account, then click "Post a Job" in the navigation. Complete the job details form and submit. All jobs require admin approval before appearing publicly, usually within 24 hours.',
    category: 'Jobs',
  },
  {
    q: 'Why is my job showing as "Pending Approval"?',
    a: 'All jobs are reviewed by our admin team to ensure quality and compliance before being published. This typically takes 24-48 hours during business days.',
    category: 'Jobs',
  },
  {
    q: 'Can employers see my full application?',
    a: 'Yes. When you apply, the employer receives your profile details (name, profession, experience, bio, phone number) and your cover letter. Your email is visible to the employer upon application.',
    category: 'Applications',
  },
  {
    q: 'What happens when my application is accepted?',
    a: 'When an employer accepts your application, the job is automatically closed to prevent further applications. You\'ll see your application status change to "Accepted" in your dashboard.',
    category: 'Applications',
  },
  {
    q: 'How do I delete my application?',
    a: 'Go to your Job Seeker Dashboard, navigate to "My Applications", and click the Delete button next to any Pending application. Accepted or Rejected applications cannot be deleted.',
    category: 'Applications',
  },
  {
    q: 'Is Healthecareer free to use?',
    a: 'Job Seekers can browse and apply to jobs completely free. Employers can post jobs for free, with premium listing options available for increased visibility.',
    category: 'Pricing',
  },
  {
    q: 'How do I contact the admin team?',
    a: 'Use our Contact Us page to reach the admin team directly. For urgent account issues, email admin@healthecareer.com directly.',
    category: 'Support',
  },
  {
    q: 'What should I do if I notice a fraudulent job posting?',
    a: 'All jobs are vetted by our admin team. If you notice anything suspicious, please contact us immediately via the Contact Us page and we\'ll investigate within 24 hours.',
    category: 'Safety',
  },
  {
    q: 'Can I edit my profile after registration?',
    a: 'Yes! Job Seekers can update their name, phone, profession, experience, and bio at any time from the Profile tab in their dashboard. Employers can similarly update their company details.',
    category: 'Account',
  },
];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', ...new Set(faqs.map(f => f.category))];
  const filtered = activeCategory === 'All' ? faqs : faqs.filter(f => f.category === activeCategory);

  return (
    <PageLayout
      title="Frequently Asked Questions"
      subtitle="Everything you need to know about using Healthecareer"
      breadcrumb="Help"
    >
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              activeCategory === cat
                ? 'bg-[#5CAFC5] text-white'
                : 'border border-gray-200 text-gray-600 hover:border-[#5CAFC5] hover:text-[#5CAFC5]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-3 max-w-3xl">
        {filtered.map((faq, i) => (
          <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden hover:border-[#5CAFC5]/50 transition-colors">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="bg-[#5CAFC5]/10 text-[#5CAFC5] text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0">{faq.category}</span>
                <span className="font-semibold text-gray-800 text-sm">{faq.q}</span>
              </div>
              {openIndex === i ? (
                <ChevronUp className="w-4 h-4 text-[#5CAFC5] flex-shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
              )}
            </button>
            {openIndex === i && (
              <div className="px-5 pb-5 border-t border-gray-100 bg-gray-50">
                <p className="text-gray-600 text-sm leading-relaxed pt-4">{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 bg-[#5CAFC5]/5 border border-[#5CAFC5]/20 rounded-2xl p-6 max-w-3xl">
        <h3 className="font-bold text-gray-800 mb-2">Still have questions?</h3>
        <p className="text-sm text-gray-600 mb-3">Our support team typically responds within 2-4 business hours.</p>
        <a href="/contact" className="bg-[#5CAFC5] text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-[#4a9fb5] transition-colors inline-block">
          Contact Support
        </a>
      </div>
    </PageLayout>
  );
}
