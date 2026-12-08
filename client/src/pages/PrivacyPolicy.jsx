import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, Mail } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { businessData } from '../data/businessData';

const sections = [
  {
    num: '01',
    title: 'Information We Collect',
    body: `When you submit a booking enquiry, contact form, or feedback through ${businessData.name}, we may collect personal details such as your full name, mobile number, WhatsApp number, email address, pickup and drop locations, travel dates, and passenger requirements.`,
  },
  {
    num: '02',
    title: 'How We Use Your Information',
    list: [
      'To prepare accurate travel quotations and check vehicle availability.',
      'To coordinate pickup, drop-off, and driver assignment for confirmed trips.',
      'To communicate booking updates, itinerary changes, or customer support responses.',
      'To improve our travel services and customer experience.',
    ],
  },
  {
    num: '03',
    title: 'Data Sharing & Confidentiality',
    body: `We do not sell, rent, or trade your personal information to third parties. Necessary trip details (such as your name, pickup point, and contact number) are shared only with the assigned driver or operational team to fulfil your confirmed journey.`,
  },
  {
    num: '04',
    title: 'Data Security & Retention',
    body: `We take reasonable administrative and technical precautions to protect your enquiry details from unauthorised access or disclosure.`,
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <SEO title="Privacy Policy" canonicalPath="/privacy-policy" />
      <PageHero
        title="Privacy Policy"
        subtitle="How Sri Hari Yatra Tours & Travels collects, uses, and protects your personal information."
        breadcrumb="Privacy Policy"
      />
      <section className="py-16 md:py-20 bg-[#FFF9EE]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3 bg-white p-5 rounded-2xl border border-[#D4A017]/30 shadow-sm">
            <ShieldCheck className="w-6 h-6 text-[#D4A017] shrink-0" />
            <p className="text-sm text-[#102A3A]">
              Your privacy matters to us. This policy outlines how {businessData.name} handles your enquiry and booking information.
            </p>
          </div>

          {sections.map((sec) => (
            <div
              key={sec.num}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 hover:border-[#D4A017]/50 shadow-sm transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="px-2.5 py-1 rounded-md bg-[#06283D] text-[#F3D477] text-xs font-bold">
                  {sec.num}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#06283D]">
                  {sec.title}
                </h2>
              </div>
              {sec.body && <p className="text-sm text-[#64748B] leading-relaxed">{sec.body}</p>}
              {sec.list && (
                <ul className="list-disc list-inside space-y-2 text-sm text-[#64748B] leading-relaxed">
                  {sec.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="bg-[#031725] text-white p-6 sm:p-8 rounded-2xl border border-[#D4A017]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#F3D477]">Questions About Your Privacy?</h3>
              <p className="mt-1 text-sm text-white/80">{businessData.address}</p>
              <div className="mt-3 flex flex-wrap gap-4 text-xs text-white/90">
                <a href={businessData.primaryPhoneHref} className="inline-flex items-center gap-1.5 hover:text-[#F3D477]">
                  <Phone className="w-3.5 h-3.5 text-[#D4A017]" /> {businessData.primaryPhone}
                </a>
                <a href={businessData.emailHref} className="inline-flex items-center gap-1.5 hover:text-[#F3D477]">
                  <Mail className="w-3.5 h-3.5 text-[#D4A017]" /> {businessData.email}
                </a>
              </div>
            </div>
            <Link
              to="/contact"
              className="shrink-0 px-6 py-3 rounded-full bg-[#D4A017] text-[#031725] font-semibold text-sm text-center hover:bg-[#b88912]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
