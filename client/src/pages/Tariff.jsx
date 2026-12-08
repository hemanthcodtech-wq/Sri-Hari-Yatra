import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import FaqSection from '../components/common/FaqSection';
import { tariffData } from '../data/tariffData';
import { faqData } from '../data/faqData';
import tariffHeroImg from '../assets/images/executive-sedan.jpg';
import { businessData } from '../data/businessData';

function QuoteBtn({ vehicle = '', type = '' }) {
  const msg = encodeURIComponent(
    `Hello Sri Hari Yatra Tours & Travels! I would like to request a quote for ${vehicle}${type ? ` (${type})` : ''}. Please share the fare details.`
  );
  return (
    <a
      href={`https://wa.me/${businessData.whatsappNumber}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold hover:bg-emerald-100 transition-colors whitespace-nowrap"
    >
      <MessageCircle className="w-3.5 h-3.5" /> Request a Quote
    </a>
  );
}

export default function Tariff() {
  return (
    <>
      <SEO title="Tariff" canonicalPath="/tariff" />
      <PageHero
        title="Clear Pricing for Comfortable Journeys"
        subtitle="Transparent fare structures for local rentals, outstation trips and airport transfers."
        breadcrumb="Tariff"
        bgImage={tariffHeroImg}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-[#FFF9EE] border border-[#D4A017]/30 rounded-xl p-5 text-sm text-[#102A3A]">
            {tariffData.note}
          </div>

          {/* Local Rental Tariff */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#06283D] mb-4">Local Rental Tariff</h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#06283D] text-white">
                  <tr>
                    <th className="p-4">Vehicle</th>
                    <th className="p-4">4 Hrs / 40 KM</th>
                    <th className="p-4">8 Hrs / 80 KM</th>
                    <th className="p-4">Extra Hr</th>
                    <th className="p-4">Extra KM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {tariffData.localRentals.map((row) => (
                    <tr key={row.vehicle} className="hover:bg-slate-50">
                      <td className="p-4 font-semibold text-[#06283D]">{row.vehicle}</td>
                      <td className="p-4"><QuoteBtn vehicle={row.vehicle} type="4 Hrs / 40 KM" /></td>
                      <td className="p-4"><QuoteBtn vehicle={row.vehicle} type="8 Hrs / 80 KM" /></td>
                      <td className="p-4"><QuoteBtn vehicle={row.vehicle} type="Extra Hour" /></td>
                      <td className="p-4"><QuoteBtn vehicle={row.vehicle} type="Extra KM" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Outstation Tariff */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#06283D] mb-4">Outstation Tariff</h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#06283D] text-white">
                  <tr>
                    <th className="p-4">Vehicle Category</th>
                    <th className="p-4">Per KM Charge</th>
                    <th className="p-4">Min Daily KM</th>
                    <th className="p-4">Driver Allowance</th>
                    <th className="p-4">Additional Charges</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {tariffData.outstationRentals.map((row) => (
                    <tr key={row.vehicle} className="hover:bg-slate-50">
                      <td className="p-4 font-semibold text-[#06283D]">{row.vehicle}</td>
                      <td className="p-4"><QuoteBtn vehicle={row.vehicle} type="Outstation Per KM" /></td>
                      <td className="p-4 text-[#64748B]">{row.minKm}</td>
                      <td className="p-4 text-[#64748B]">{row.driverBatta}</td>
                      <td className="p-4 text-[#64748B]">{row.additional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Airport Transfer Tariff */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#06283D] mb-4">Airport Transfer Tariff</h2>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#06283D] text-white">
                  <tr>
                    <th className="p-4">Pickup Location</th>
                    <th className="p-4">Drop Location</th>
                    <th className="p-4">Vehicle Type</th>
                    <th className="p-4">Fare</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {tariffData.airportTransfers.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-4 font-semibold text-[#06283D]">{row.pickup}</td>
                      <td className="p-4 text-[#102A3A]">{row.drop}</td>
                      <td className="p-4 text-[#64748B]">{row.vehicleType}</td>
                      <td className="p-4"><QuoteBtn vehicle={row.vehicleType} type={`${row.pickup} → ${row.drop}`} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/booking"
              className="inline-block px-8 py-3.5 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm"
            >
              Request a Custom Quote
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        title="Tariff & Billing FAQs"
        items={faqData.slice(5, 8)}
      />
    </>
  );
}
