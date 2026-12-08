import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, ExternalLink, CheckCircle2, CalendarCheck } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import FaqSection from '../components/common/FaqSection';
import { businessData } from '../data/businessData';
import contactHeroImg from '../assets/images/tirumala-temple.jpg';

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <SEO title="Contact Us" canonicalPath="/contact" />
      <PageHero
        title="Let’s Plan Your Next Journey"
        subtitle="Reach out to our Tirupati team for bookings, quotations and customised tour plans."
        breadcrumb="Contact Us"
        bgImage={contactHeroImg}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
                GET IN TOUCH
              </span>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#06283D]">
                {businessData.name}
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Whether you need an airport pickup, a Tirumala pilgrimage transfer, or a customised South India tour package, our team is ready to assist you.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#FFF9EE] p-5 rounded-2xl border border-[#D4A017]/25">
                <Phone className="w-5 h-5 text-[#D4A017] mb-2" />
                <h3 className="font-semibold text-sm text-[#06283D]">Call Us</h3>
                <div className="mt-2 space-y-1 text-sm text-[#64748B]">
                  {businessData.phones.map((p) => (
                    <a key={p.number} href={p.href} className="block hover:text-[#06283D] font-medium">
                      {p.number}
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-[#FFF9EE] p-5 rounded-2xl border border-[#D4A017]/25">
                <Mail className="w-5 h-5 text-[#D4A017] mb-2" />
                <h3 className="font-semibold text-sm text-[#06283D]">Email Us</h3>
                <a
                  href={businessData.emailHref}
                  className="mt-2 block text-sm text-[#64748B] break-all hover:text-[#06283D] font-medium"
                >
                  {businessData.email}
                </a>
              </div>

              <div className="bg-[#FFF9EE] p-5 rounded-2xl border border-[#D4A017]/25 sm:col-span-2">
                <MapPin className="w-5 h-5 text-[#D4A017] mb-2" />
                <h3 className="font-semibold text-sm text-[#06283D]">Visit Our Office</h3>
                <p className="mt-1 text-sm text-[#64748B]">{businessData.address}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={businessData.mapsQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#06283D] text-[#F3D477] text-xs font-semibold"
                  >
                    Get Directions <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={businessData.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Us
                  </a>
                  <Link
                    to="/booking"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D4A017] text-[#031725] text-xs font-semibold"
                  >
                    <CalendarCheck className="w-3.5 h-3.5" /> Book Your Ride
                  </Link>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm h-64">
              <iframe
                title="Sri Hari Yatra Tours & Travels Location"
                src="https://maps.google.com/maps?q=Tirupati,Andhra+Pradesh+517507&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="bg-[#FFF9EE] p-6 sm:p-8 rounded-2xl border border-[#D4A017]/30 h-fit">
            {sent ? (
              <div className="text-center py-10">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h3 className="font-serif text-2xl font-bold text-[#06283D]">Message Received</h3>
                <p className="mt-2 text-sm text-[#64748B]">
                  Thank you for contacting {businessData.name}. Our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <h3 className="font-serif text-2xl font-bold text-[#06283D]">Send an Enquiry</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" required placeholder="Full Name *" className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white" />
                  <input type="tel" required placeholder="Mobile Number *" className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="email" placeholder="Email Address" className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white" />
                  <select className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white">
                    <option>Enquiry Type: General</option>
                    <option>Local Car Rental</option>
                    <option>Outstation Car Rental</option>
                    <option>Tirumala / Temple Tour</option>
                    <option>Airport / Railway Transfer</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Preferred Destination" className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white" />
                  <input type="date" className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white" />
                </div>
                <textarea rows="4" required placeholder="Your Message / Travel Requirements *" className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white" />
                <label className="flex items-start gap-2 text-xs text-[#64748B]">
                  <input type="checkbox" required className="mt-1" />
                  <span>I consent to {businessData.name} contacting me regarding this enquiry.</span>
                </label>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
