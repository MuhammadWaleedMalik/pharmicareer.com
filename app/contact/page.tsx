'use client';

import { useState } from 'react';
import PageLayout from '@/components/PageLayout';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', type: 'General' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    setSending(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Message sent! We\'ll respond within 24 hours. 📧');
    setForm({ name: '', email: '', subject: '', message: '', type: 'General' });
    setSending(false);
  };

  return (
    <PageLayout title="Contact Us" subtitle="Get in touch with the Healthecareer team" breadcrumb="Support">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-[#5CAFC5] to-[#4a9fb5] rounded-2xl p-6 text-white shadow-xl">
            <h3 className="font-bold text-lg mb-4">Get In Touch</h3>
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'support@healthecareer.com' },
                { icon: Phone, label: 'Phone', value: '+44 20 7946 0958' },
                { icon: MapPin, label: 'Address', value: '25 Kings Road, London, EC1A 1BB' },
                { icon: Clock, label: 'Hours', value: 'Mon–Fri, 9:00 AM – 6:00 PM GMT' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div className="bg-white/20 p-2 rounded-lg flex-shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-white/60 text-xs">{item.label}</p>
                      <p className="text-sm font-medium">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border border-gray-200 rounded-2xl p-5">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#5CAFC5]" /> Quick Help
            </h3>
            <div className="space-y-2">
              {['Account Issues', 'Job Posting Help', 'Application Questions', 'Technical Support', 'Partnership Enquiries'].map(item => (
                <button
                  key={item}
                  onClick={() => setForm(p => ({ ...p, subject: item }))}
                  className="w-full text-left px-3 py-2 text-xs text-gray-600 hover:bg-[#5CAFC5]/5 hover:text-[#5CAFC5] rounded-lg transition-colors"
                >
                  → {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <h3 className="font-bold text-xl text-gray-800 mb-6">Send us a Message</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Full Name *</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="Your full name"
                  required
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Email Address *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="your@email.com"
                  required
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Enquiry Type</label>
                <select
                  value={form.type}
                  onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] bg-white"
                >
                  {['General', 'Technical Support', 'Partnership', 'Job Posting', 'Billing', 'Other'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                  placeholder="Brief subject line"
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#5CAFC5] transition-colors"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wider">Message *</label>
              <textarea
                value={form.message}
                onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                rows={6}
                placeholder="Describe your enquiry in detail..."
                required
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#5CAFC5] resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full bg-gradient-to-r from-[#5CAFC5] to-[#4a9fb5] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-60 shadow-lg"
            >
              <Send className="w-4 h-4" />
              {sending ? 'Sending...' : 'Send Message'}
            </button>

            <p className="text-xs text-gray-400 text-center mt-3">
              We typically respond within 2-4 business hours during weekdays.
            </p>
          </form>
        </div>
      </div>
    </PageLayout>
  );
}
