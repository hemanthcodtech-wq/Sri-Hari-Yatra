import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import FaqSection from '../components/common/FaqSection';
import { fleetData } from '../data/fleetData';
import { faqData } from '../data/faqData';
import { packagesData } from '../data/packagesData';
import { businessData } from '../data/businessData';
import { useData } from '../context/DataContext';
import bookingHeroImg from '../assets/images/family-tour.jpg';

export default function Booking() {
  const { addQuery } = useData();
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    tripType: searchParams.get('tripType') || 'Local Trip',
    pickup: searchParams.get('pickup') || '',
    drop: searchParams.get('drop') || searchParams.get('destination') || '',
    date: searchParams.get('date') || '',
    time: searchParams.get('time') || '',
    returnDate: searchParams.get('returnDate') || '',
    tourPackage: searchParams.get('package') || '',
    vehicle: searchParams.get('vehicle') || 'Maruti Suzuki Dzire',
    passengers: searchParams.get('passengers') || '4',
    luggage: '2-3 Bags',
    name: '',
    mobile: '',
    email: '',
    whatsapp: '',
    notes: '',
    acceptedTerms: false,
  });

  const whatsappMessage = encodeURIComponent(
    `Hello Sri Hari Yatra Tours & Travels,\nI would like to request a quote:\n- Trip Type: ${form.tripType}${form.tourPackage ? `\n- Package: ${form.tourPackage}` : ''}\n- Pickup: ${form.pickup}\n- Drop: ${form.drop}\n- Date & Time: ${form.date} ${form.time}${form.returnDate ? `\n- Return Date: ${form.returnDate}` : ''}\n- Vehicle: ${form.vehicle}\n- Passengers: ${form.passengers}\n- Luggage: ${form.luggage}\n- Name: ${form.name}\n- Mobile: ${form.mobile}${form.email ? `\n- Email: ${form.email}` : ''}${form.notes ? `\n- Notes: ${form.notes}` : ''}`
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (addQuery) {
      addQuery({
        name: form.name,
        phone: form.mobile,
        email: form.email,
        service: form.tourPackage || form.tripType,
        pickup: form.pickup,
        drop: form.drop,
        date: form.date,
        vehicle: form.vehicle,
        passengers: form.passengers,
        message: form.notes,
        status: 'Pending',
      });
    }
    window.open(`${businessData.whatsappHref}?text=${whatsappMessage}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <>
      <SEO title="Book Your Ride" canonicalPath="/booking" />
      <PageHero
        title="Book Your Ride"
        subtitle="Share your trip details to receive a transparent quotation and availability confirmation."
        breadcrumb="Booking"
        bgImage={bookingHeroImg}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stepper */}
          <div className="flex items-center justify-between mb-10">
            {['Trip Info', 'Vehicle', 'Your Details', 'Review'].map((label, idx) => {
              const s = idx + 1;
              return (
                <div key={label} className="flex flex-col items-center flex-1">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${
                      step >= s ? 'bg-[#06283D] text-[#F3D477]' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {s}
                  </div>
                  <span className="mt-1.5 text-xs font-medium text-[#102A3A]">{label}</span>
                </div>
              );
            })}
          </div>

          {submitted ? (
            <div className="bg-[#FFF9EE] border border-[#D4A017]/40 rounded-2xl p-8 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="font-serif text-2xl font-bold text-[#06283D]">
                Enquiry Ready to Send
              </h2>
              <p className="text-sm text-[#64748B]">
                Status: <strong>Enquiry Submitted (Awaiting Confirmation)</strong>. For immediate confirmation and quotation, send your enquiry directly via WhatsApp or call our team.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <a
                  href={`${businessData.whatsappHref}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700"
                >
                  <MessageCircle className="w-4 h-4" /> Send Enquiry via WhatsApp
                </a>
                <a
                  href={businessData.primaryPhoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#06283D] text-[#F3D477] font-semibold text-sm"
                >
                  <Phone className="w-4 h-4" /> Call {businessData.primaryPhone}
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#FFF9EE] p-6 sm:p-8 rounded-2xl border border-[#D4A017]/30 space-y-6">
              {step === 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold mb-1.5">Trip Type</label>
                    <select
                      value={form.tripType}
                      onChange={(e) => setForm({ ...form, tripType: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    >
                      <option>Local Trip</option>
                      <option>Outstation Trip</option>
                      <option>Airport Transfer</option>
                      <option>Tour Package</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Pickup Location *</label>
                    <input
                      type="text"
                      required
                      value={form.pickup}
                      onChange={(e) => setForm({ ...form, pickup: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Drop Location *</label>
                    <input
                      type="text"
                      required
                      value={form.drop}
                      onChange={(e) => setForm({ ...form, drop: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Pickup Date *</label>
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Pickup Time</label>
                    <input
                      type="time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold mb-1.5">Tour Package (Optional)</label>
                    <select
                      value={form.tourPackage}
                      onChange={(e) => setForm({ ...form, tourPackage: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    >
                      <option value="">None / Custom Trip</option>
                      {packagesData.map((p) => (
                        <option key={p.slug} value={p.name}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold mb-1.5">Preferred Vehicle</label>
                    <select
                      value={form.vehicle}
                      onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    >
                      {fleetData.map((v) => (
                        <option key={v.slug} value={v.name}>{v.name} ({v.passengers})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Number of Passengers</label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={form.passengers}
                      onChange={(e) => setForm({ ...form, passengers: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Luggage Requirements</label>
                    <input
                      type="text"
                      value={form.luggage}
                      onChange={(e) => setForm({ ...form, luggage: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">WhatsApp Number (Optional)</label>
                    <input
                      type="tel"
                      value={form.whatsapp}
                      onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold mb-1.5">Additional Requirements</label>
                    <textarea
                      rows="3"
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white"
                    />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4 text-sm">
                  <h3 className="font-serif text-xl font-bold text-[#06283D]">Review Your Enquiry</h3>
                  <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                    <p><strong>Trip Type:</strong> {form.tripType}</p>
                    <p><strong>Route:</strong> {form.pickup || '—'} → {form.drop || '—'}</p>
                    <p><strong>Date &amp; Time:</strong> {form.date || '—'} {form.time}</p>
                    <p><strong>Vehicle:</strong> {form.vehicle} ({form.passengers} passengers)</p>
                    <p><strong>Contact:</strong> {form.name || '—'} · {form.mobile || '—'}</p>
                  </div>
                  <label className="flex items-start gap-2 text-xs text-[#64748B]">
                    <input
                      type="checkbox"
                      required
                      checked={form.acceptedTerms}
                      onChange={(e) => setForm({ ...form, acceptedTerms: e.target.checked })}
                      className="mt-1"
                    />
                    <span>I agree to the Terms &amp; Conditions and understand this is an enquiry awaiting confirmation.</span>
                  </label>
                </div>
              )}

              <div className="flex justify-between pt-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-6 py-2.5 rounded-full border border-[#06283D] text-[#06283D] text-sm font-semibold"
                  >
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    className="px-6 py-2.5 rounded-full bg-[#06283D] text-[#F3D477] text-sm font-semibold"
                  >
                    Continue →
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-7 py-2.5 rounded-full bg-[#D4A017] text-[#031725] text-sm font-semibold"
                  >
                    Submit Booking Enquiry
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </section>

      <FaqSection
        title="Booking FAQs"
        items={faqData.slice(0, 4)}
      />
    </>
  );
}
