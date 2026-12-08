import { Link } from 'react-router-dom';
import { FileText, Phone, Mail } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { businessData } from '../data/businessData';

const sections = [
  {
    num: '01',
    title: 'Booking & Confirmation Policy',
    body: `Submitting an online form or WhatsApp request constitutes a travel enquiry. A booking is considered confirmed only after ${businessData.name} verifies vehicle availability and shares a formal confirmation with the customer.`,
  },
  {
    num: '02',
    title: 'Tariffs, Tolls & Additional Charges',
    list: [
      'Quotations are prepared based on the selected vehicle category, route, and travel dates.',
      'Unless explicitly stated in a package quotation, highway tolls, parking fees, interstate permits, ghat/hill entry fees, and driver allowances are payable at actuals.',
      'Any route extensions or additional hours/kilometres beyond the confirmed itinerary will be billed as per the agreed tariff.',
    ],
  },
  {
    num: '03',
    title: 'Pilgrimage & Temple Travel Scope',
    body: `${businessData.name} provides road transportation and tour travel services only. We do not arrange, sell, or guarantee temple darshan tickets, VIP entry, or special temple access.`,
  },
  {
    num: '04',
    title: 'Passenger Responsibilities',
    list: [
      'Passengers are requested to adhere to the vehicle’s seating and luggage capacity for safety and comfort.',
      `Please take care of personal belongings; ${businessData.name} is not responsible for items left behind in vehicles.`,
      'Smoking or carrying prohibited items inside the vehicle is strictly not permitted.',
    ],
  },
];

export default function TermsConditions() {
  return (
    <>
      <SEO title="Terms & Conditions" canonicalPath="/terms-and-conditions" />
      <PageHero
        title="Terms & Conditions"
        subtitle="Guidelines governing bookings, vehicle usage, and travel services with Sri Hari Yatra Tours & Travels."
        breadcrumb="Terms & Conditions"
      />
      <section className="py-16 md:py-20 bg-[#FFF9EE]/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3 bg-white p-5 rounded-2xl border border-[#D4A017]/30 shadow-sm">
            <FileText className="w-6 h-6 text-[#D4A017] shrink-0" />
            <p className="text-sm text-[#102A3A]">
              Please review these terms carefully before confirming your travel arrangements with {businessData.name}.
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
              <h3 className="font-serif text-xl font-bold text-[#F3D477]">Need Clarification?</h3>
              <p className="mt-1 text-sm text-white/80">Reach our Tirupati team for any booking or tariff questions.</p>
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
              to="/booking"
              className="shrink-0 px-6 py-3 rounded-full bg-[#D4A017] text-[#031725] font-semibold text-sm text-center hover:bg-[#b88912]"
            >
              Book Your Ride
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
