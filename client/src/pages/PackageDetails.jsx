import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Car,
  Info,
  ArrowRight,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { packagesData } from '../data/packagesData';
import { fleetData } from '../data/fleetData';
import { businessData } from '../data/businessData';
import { useData } from '../context/DataContext';
import { whatsappBooking } from '../data/siteData';
import tirumalaImg from '../assets/images/tirumala-temple.jpg';
import premiumSuvImg from '../assets/images/premium-suv.jpg';

const resolveImg = (src, fallback) => src || fallback;

export default function PackageDetails() {
  const { slug } = useParams();
  const { tours, fleets } = useData();
  const activeFleet = fleets?.length ? fleets : fleetData;

  const rawList = tours?.length ? tours : packagesData;
  const normalizedList = rawList.map((p, idx) => {
    const fallback = packagesData[idx % packagesData.length];
    if (Array.isArray(p)) {
      return {
        ...fallback,
        id: p[5] || idx,
        name: p[0] || fallback.name,
        duration: p[1] || fallback.duration,
        route: p[2] || '',
        price: p[3] || '',
        image: p[4] || fallback.image,
        slug: fallback.slug,
        destinationsCovered: p[2]
          ? p[2].split(/[-→,]/).map((s) => s.trim()).filter(Boolean)
          : fallback.destinationsCovered,
      };
    }
    return {
      ...fallback,
      ...p,
      name: p.name || p.title || fallback.name,
      image: p.image || p.image_url || p.img || fallback.image,
    };
  });

  const pkg =
    normalizedList.find((p) => p.slug === slug || String(p.id) === slug) ||
    packagesData.find((p) => p.slug === slug);

  if (!pkg) {
    return (
      <div className="py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#06283D]">Package Not Found</h1>
        <Link to="/tour-packages" className="mt-4 inline-block text-[#D4A017] font-semibold">
          ← Back to Tour Packages
        </Link>
      </div>
    );
  }

  const related = packagesData.filter((p) => p.slug !== pkg.slug).slice(0, 3);

  return (
    <>
      <SEO title={pkg.name} description={pkg.overview} canonicalPath={`/tour-packages/${pkg.slug}`} />
      <PageHero
        title={pkg.name}
        subtitle={`${pkg.duration} · Starting from ${pkg.startingLocation || 'Tirupati'}`}
        breadcrumb={pkg.name}
        bgImage={pkg.image}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {/* Quick Meta */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-[#FFF9EE] p-5 rounded-2xl border border-[#D4A017]/25 text-sm">
              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-[#D4A017] shrink-0" />
                <div>
                  <span className="block text-[11px] text-[#64748B] uppercase">Duration</span>
                  <strong className="text-[#06283D]">{pkg.duration}</strong>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-[#D4A017] shrink-0" />
                <div>
                  <span className="block text-[11px] text-[#64748B] uppercase">Pickup</span>
                  <strong className="text-[#06283D]">{pkg.startingLocation || 'Tirupati'}</strong>
                </div>
              </div>
              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <Car className="w-5 h-5 text-[#D4A017] shrink-0" />
                <div>
                  <span className="block text-[11px] text-[#64748B] uppercase">Vehicles</span>
                  <strong className="text-[#06283D]">{(pkg.vehicles || ['Sedan', 'SUV']).slice(0, 2).join(', ')}</strong>
                </div>
              </div>
            </div>

            {/* Overview */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#06283D]">Package Overview</h2>
              <p className="mt-3 text-[#64748B] leading-relaxed">{pkg.overview}</p>
            </div>

            {/* Places Covered */}
            {pkg.destinationsCovered?.length > 0 && (
              <div>
                <h3 className="font-serif text-xl font-bold text-[#06283D] mb-3">Places Covered</h3>
                <div className="flex flex-wrap gap-2">
                  {pkg.destinationsCovered.map((place) => (
                    <span
                      key={place}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF9EE] border border-[#D4A017]/30 text-xs font-semibold text-[#06283D]"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#D4A017]" /> {place}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights */}
            {pkg.highlights?.length > 0 && (
              <div>
                <h3 className="font-serif text-xl font-bold text-[#06283D] mb-3">Package Highlights</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-2.5 bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <CheckCircle2 className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#102A3A]">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Day-wise Itinerary */}
            {pkg.itinerary?.length > 0 && (
              <div>
                <h3 className="font-serif text-xl font-bold text-[#06283D] mb-4">Day-Wise Itinerary</h3>
                <div className="space-y-4">
                  {pkg.itinerary.map((item) => (
                    <div key={item.day} className="bg-[#FFF9EE] p-5 rounded-xl border border-[#D4A017]/25">
                      <span className="text-xs font-bold uppercase text-[#D4A017]">{item.day}</span>
                      <h4 className="font-serif text-lg font-bold text-[#06283D] mt-1">{item.title}</h4>
                      <p className="text-sm text-[#64748B] mt-1 leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Available Vehicle Options */}
            <div>
              <h3 className="font-serif text-xl font-bold text-[#06283D] mb-4">Available Vehicle Options</h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#06283D] text-white">
                    <tr>
                      <th className="p-3.5">Vehicle Category</th>
                      <th className="p-3.5">Capacity</th>
                      <th className="p-3.5">Tariff / Quote</th>
                      <th className="p-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeFleet.slice(0, 6).map((v, idx) => {
                      const vName = v.name || v.title || 'Vehicle';
                      const vImg = resolveImg(
                        v.image || v.image_url || v.img,
                        fleetData[idx % fleetData.length]?.image || premiumSuvImg
                      );
                      const vCap = v.passengers || v.capacity || '4+ Passengers';
                      return (
                        <tr key={v.id || v.slug || idx} className="hover:bg-[#FFF9EE]/60">
                          <td className="p-3.5">
                            <div className="flex items-center gap-3">
                              <img
                                src={vImg}
                                alt={vName}
                                onError={(e) => {
                                  e.currentTarget.onerror = null;
                                  e.currentTarget.src = premiumSuvImg;
                                }}
                                className="w-16 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                                loading="lazy"
                              />
                              <div>
                                <div className="font-semibold text-[#06283D]">{vName}</div>
                                <div className="text-xs text-[#64748B]">{v.category || 'AC Vehicle'}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-3.5 text-[#64748B]">{vCap}</td>
                          <td className="p-3.5 text-[#D4A017] font-medium">
                            {pkg.price ? `From ${pkg.price}` : 'Request a Quote'}
                          </td>
                          <td className="p-3.5 text-right">
                            <a
                              href={whatsappBooking(`Hello Sri Hari Yatra Tours & Travels, I would like to book the ${pkg.name} package with ${vName}.`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block px-3.5 py-1.5 rounded-full bg-[#D4A017] text-[#031725] text-xs font-semibold hover:bg-[#b88912]"
                            >
                              Book
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100">
                <h3 className="font-serif text-lg font-bold text-[#06283D] mb-3">Inclusions</h3>
                <ul className="space-y-2 text-sm text-[#64748B]">
                  {(pkg.inclusions || []).map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-rose-50/40 p-5 rounded-2xl border border-rose-100">
                <h3 className="font-serif text-lg font-bold text-[#06283D] mb-3">Exclusions</h3>
                <ul className="space-y-2 text-sm text-[#64748B]">
                  {(pkg.exclusions || []).map((exc) => (
                    <li key={exc} className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Important Travel Info */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2 text-xs text-[#64748B]">
              <h3 className="font-serif text-base font-bold text-[#06283D] flex items-center gap-2">
                <Info className="w-4 h-4 text-[#D4A017]" /> Important Travel Information
              </h3>
              <p>
                • {businessData.name} provides road transportation only and does not arrange temple darshan tickets or special entry passes.
              </p>
              <p>
                • Highway tolls, parking fees, state entry permits, and driver allowances apply as per the confirmed quotation.
              </p>
              <p>
                • Please review our <Link to="/cancellation-policy" className="text-[#06283D] underline">Cancellation Policy</Link> for rescheduling terms.
              </p>
            </div>
          </div>

          {/* Sticky Booking Sidebar */}
          <aside className="bg-[#031725] text-white p-7 rounded-2xl h-fit sticky top-28 border border-[#D4A017]/30 shadow-xl">
            <h3 className="font-serif text-xl font-bold text-[#F3D477]">Enquire for This Package</h3>
            {pkg.price && (
              <p className="mt-2 text-lg font-bold text-white">Starting from {pkg.price}</p>
            )}
            <p className="mt-2 text-sm text-white/80">
              Available Vehicles: {(pkg.vehicles || ['Sedan', 'SUV', 'Premium SUV', 'Tempo Traveller']).join(', ')}
            </p>
            <p className="mt-2 text-xs text-white/70">
              Pricing is shared transparently upon enquiry based on your travel dates and vehicle choice.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href={whatsappBooking(`Hello Sri Hari Yatra Tours & Travels, I would like to book the ${pkg.name} package.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center py-3 rounded-full bg-[#D4A017] text-[#031725] font-semibold text-sm hover:bg-[#b88912]"
              >
                Book Now via WhatsApp
              </a>
              <a
                href={businessData.primaryPhoneHref}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full border border-white/25 text-white text-sm hover:bg-white/10"
              >
                <Phone className="w-4 h-4 text-[#D4A017]" /> {businessData.primaryPhone}
              </a>
              <a
                href={businessData.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-emerald-600 text-white text-sm hover:bg-emerald-700"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
              </a>
            </div>
          </aside>
        </div>

        {/* Related Packages */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#06283D]">Related Tour Packages</h2>
            <Link to="/tour-packages" className="inline-flex items-center gap-1 text-sm font-semibold text-[#D4A017] hover:text-[#06283D]">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/tour-packages/${rel.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#D4A017]/50 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={rel.image}
                    alt={rel.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = tirumalaImg;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-[#D4A017] uppercase">{rel.duration}</span>
                  <h3 className="mt-1 font-serif text-lg font-bold text-[#06283D]">{rel.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
