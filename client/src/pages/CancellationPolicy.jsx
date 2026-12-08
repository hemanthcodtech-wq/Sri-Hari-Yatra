import { Link } from 'react-router-dom';
import { RefreshCw, Phone, Mail } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { businessData } from '../data/businessData';

const sections = [
  {
    num: '01',
    title: 'Requesting a Cancellation or Reschedule',
    body: `If your travel plans change, please inform ${businessData.name} as early as possible by calling ${businessData.primaryPhone} or emailing ${businessData.email}. Early notice helps us accommodate rescheduling requests smoothly.`,
  },
  {
    num: '02',
    title: 'Applicable Terms',
    body: `Cancellation and rescheduling terms depend on the vehicle category, travel dates, and whether third-party arrangements were made. Exact applicable terms are communicated clearly at the time of booking confirmation.`,
  },
  {
    num: '03',
    title: 'Refund Processing',
    body: `Where an advance or refundable amount applies under confirmed booking terms, any approved refund will be processed through the original payment or banking channel within a reasonable timeframe communicated by our team.`,
  },
];

export default function CancellationPolicy() {
  return (
    <>
      <SEO title="Cancellation Policy" canonicalPath="/cancellation-policy" />
      <PageHero
        title="Cancellation & Refund Policy"
        subtitle="Clear guidelines for rescheduling or cancelling your travel arrangements."
        breadcrumb="Cancellation Policy"
      />
      <section className="py-16 md:py-20 bg-[#FFF9EE]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3 bg-white p-5 rounded-2xl border border-[#D4A017]/30 shadow-sm">
            <RefreshCw className="w-6 h-6 text-[#D4A017] shrink-0" />
            <p className="text-sm text-[#102A3A]">
              We understand travel plans can change. Contact our team as early as possible for rescheduling or cancellation support.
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
              <p className="text-sm text-[#64748B] leading-relaxed">{sec.body}</p>
            </div>
          ))}

          <div className="bg-[#031725] text-white p-6 sm:p-8 rounded-2xl border border-[#D4A017]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#F3D477]">Need Assistance?</h3>
              <p className="mt-1 text-sm text-white/80">Call or email our Tirupati desk for immediate support.</p>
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
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
