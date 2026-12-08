import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Phone, MessageCircle, ArrowRight, ChevronDown, Car } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { servicesData } from '../data/servicesData';
import { businessData } from '../data/businessData';

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = servicesData.find((s) => s.slug === slug);
  const [openFaq, setOpenFaq] = useState(null);

  const waMsg = encodeURIComponent(
    `Hello ${businessData.name}! I am interested in your "${service?.title}" service. Please share availability and pricing.`
  );
  const waLink = `https://wa.me/${businessData.whatsappNumber}?text=${waMsg}`;

  if (!service) {
    return (
      <div className="py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#06283D]">Service Not Found</h1>
        <Link to="/services" className="mt-4 inline-block text-[#D4A017] font-semibold">
          ← Back to Services
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={service.title} description={service.shortDescription} canonicalPath={`/services/${service.slug}`} />
      <PageHero
        title={service.title}
        subtitle={service.shortDescription}
        breadcrumb={service.title}
        bgImage={service.image}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ── Left: Main Content ── */}
          <div className="lg:col-span-2 space-y-10">

            {/* Overview */}
            <div>
              <span className="text-xs font-semibold tracking-widest text-[#D4A017] uppercase">{service.eyebrow}</span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#06283D]">Service Overview</h2>
              <p className="mt-3 text-[#64748B] leading-relaxed">{service.overview}</p>
            </div>

            {/* Vehicles Table */}
            {service.vehicles?.length > 0 && (
              <div>
                <h3 className="font-serif text-xl font-bold text-[#06283D] mb-4 flex items-center gap-2">
                  <Car className="w-5 h-5 text-[#D4A017]" /> Available Vehicles & Rates
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-[#06283D] text-white">
                      <tr>
                        <th className="p-4">Vehicle</th>
                        <th className="p-4">Specifications</th>
                        <th className="p-4">Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {service.vehicles.map((v, i) => (
                        <tr key={i} className="hover:bg-[#FFF9EE] transition-colors">
                          <td className="p-4 font-semibold text-[#06283D]">{v.name}</td>
                          <td className="p-4 text-[#64748B]">{v.spec}</td>
                          <td className="p-4 text-[#D4A017] font-semibold">{v.rate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Highlights */}
            {service.highlights?.length > 0 && (
              <div>
                <h3 className="font-serif text-xl font-bold text-[#06283D] mb-4">Key Highlights</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 bg-[#FFF9EE] p-4 rounded-xl border border-[#D4A017]/15">
                      <CheckCircle2 className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#102A3A]">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Feature Details */}
            {service.featureDetails?.length > 0 && (
              <div>
                <h3 className="font-serif text-xl font-bold text-[#06283D] mb-4">What's Included</h3>
                <div className="space-y-3">
                  {service.featureDetails.map((f, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-xl border border-slate-200 hover:border-[#D4A017]/40 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-[#D4A017] mt-2 shrink-0" />
                      <div>
                        <p className="font-semibold text-[#06283D] text-sm">{f.title}</p>
                        <p className="text-sm text-[#64748B] mt-0.5">{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* How to Book Steps */}
            {service.steps?.length > 0 && (
              <div>
                <h3 className="font-serif text-xl font-bold text-[#06283D] mb-4">How to Book</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  {service.steps.map((step, i) => (
                    <div key={i} className="flex-1 bg-[#06283D] text-white p-5 rounded-xl">
                      <span className="font-serif text-2xl font-bold text-[#D4A017]">0{i + 1}</span>
                      <p className="mt-2 text-sm text-white/85 leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {service.faqs?.length > 0 && (
              <div>
                <h3 className="font-serif text-xl font-bold text-[#06283D] mb-4">Frequently Asked Questions</h3>
                <div className="space-y-2">
                  {service.faqs.map((faq, i) => (
                    <div key={i} className="rounded-xl border border-[#D4A017]/20 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-[#06283D] text-sm"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown className={`w-4 h-4 text-[#D4A017] shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                      </button>
                      {openFaq === i && (
                        <div className="px-5 pb-4 text-sm text-[#64748B] leading-relaxed bg-[#FFF9EE]">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Right: Booking Sidebar ── */}
          <aside className="space-y-5">
            <div className="bg-[#031725] text-white p-7 rounded-2xl border border-[#D4A017]/30 sticky top-28">
              <h3 className="font-serif text-xl font-bold text-[#F3D477]">Book This Service</h3>
              <p className="mt-2 text-sm text-white/75">
                Share your travel dates and requirements for a quick quotation.
              </p>
              <div className="mt-6 space-y-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
                </a>
                <Link
                  to={`/booking?service=${encodeURIComponent(service.title)}`}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm transition-colors"
                >
                  Request a Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={businessData.primaryPhoneHref}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full border border-white/25 text-white text-sm hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4A017]" /> {businessData.primaryPhone}
                </a>
              </div>

              {/* Suitable For */}
              {service.suitableFor?.length > 0 && (
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-xs font-semibold text-[#F3D477] uppercase tracking-wider mb-3">Suitable For</p>
                  <div className="flex flex-wrap gap-2">
                    {service.suitableFor.map((item) => (
                      <span key={item} className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-medium">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Other Services */}
            <div className="bg-[#FFF9EE] border border-[#D4A017]/20 rounded-2xl p-5">
              <p className="text-xs font-semibold text-[#D4A017] uppercase tracking-wider mb-3">Other Services</p>
              <div className="space-y-2">
                {servicesData.filter(s => s.slug !== service.slug).slice(0, 5).map(s => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="flex items-center gap-2 text-sm text-[#06283D] hover:text-[#D4A017] font-medium transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#D4A017]" /> {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </aside>

        </div>
      </section>
    </>
  );
}
