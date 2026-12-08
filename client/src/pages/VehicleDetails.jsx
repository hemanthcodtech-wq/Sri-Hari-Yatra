import { useParams, Link } from 'react-router-dom';
import { Users, Briefcase, Wind, CheckCircle2, Phone } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { fleetData } from '../data/fleetData';
import { businessData } from '../data/businessData';
import { useData } from '../context/DataContext';
import premiumSuvImg from '../assets/images/premium-suv.jpg';

export default function VehicleDetails() {
  const { slug } = useParams();
  const { fleets } = useData();
  const activeFleet = fleets?.length ? fleets : fleetData;
  const rawVehicle =
    activeFleet.find((v) => v.slug === slug || String(v.id) === slug) ||
    fleetData.find((v) => v.slug === slug);

  const vehicle = rawVehicle
    ? {
        ...fleetData[0],
        ...rawVehicle,
        name: rawVehicle.name || rawVehicle.title || 'Vehicle',
        category: rawVehicle.category || 'AC Vehicle',
        availability: rawVehicle.availability || 'Local & Outstation',
        passengers: rawVehicle.passengers || rawVehicle.capacity || '4+ Passengers',
        luggage: rawVehicle.luggage || 'Spacious Boot',
        ac: rawVehicle.ac || 'AC',
        overview:
          rawVehicle.overview ||
          rawVehicle.description ||
          `${rawVehicle.name || 'This vehicle'} is available for local sightseeing, airport transfers, and outstation journeys from Tirupati.`,
        features: Array.isArray(rawVehicle.features) && rawVehicle.features.length
          ? rawVehicle.features
          : ['Air Conditioning', 'Clean Interiors', 'Experienced Driver', 'Local & Outstation'],
        image: rawVehicle.image || rawVehicle.image_url || rawVehicle.img || premiumSuvImg,
      }
    : null;

  if (!vehicle) {
    return (
      <div className="py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#06283D]">Vehicle Not Found</h1>
        <Link to="/fleet" className="mt-4 inline-block text-[#D4A017] font-semibold">
          ← Back to Our Fleet
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={vehicle.name} description={vehicle.overview} canonicalPath={`/fleet/${vehicle.slug}`} />
      <PageHero
        title={vehicle.name}
        subtitle={`${vehicle.category} · ${vehicle.availability}`}
        breadcrumb={vehicle.name}
        bgImage={vehicle.image}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
            <img src={vehicle.image} alt={vehicle.name} className="w-full h-80 object-cover" />
          </div>

          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold text-[#D4A017] uppercase">{vehicle.category}</span>
              <h2 className="font-serif text-3xl font-bold text-[#06283D] mt-1">{vehicle.name}</h2>
              <p className="mt-3 text-[#64748B] leading-relaxed">{vehicle.overview}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 bg-[#FFF9EE] p-4 rounded-xl border border-[#D4A017]/20 text-center text-xs">
              <div>
                <Users className="w-5 h-5 text-[#D4A017] mx-auto mb-1" />
                <span className="font-semibold text-[#06283D]">{vehicle.passengers}</span>
              </div>
              <div>
                <Briefcase className="w-5 h-5 text-[#D4A017] mx-auto mb-1" />
                <span className="font-semibold text-[#06283D]">{vehicle.luggage}</span>
              </div>
              <div>
                <Wind className="w-5 h-5 text-[#D4A017] mx-auto mb-1" />
                <span className="font-semibold text-[#06283D]">{vehicle.ac}</span>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-lg font-bold text-[#06283D] mb-3">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#102A3A]">
                {vehicle.features.map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4A017]" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#FFF9EE] p-5 rounded-xl border border-[#D4A017]/25 space-y-2 text-xs text-[#102A3A]">
              <h3 className="font-serif text-base font-bold text-[#06283D]">Tariff &amp; Booking Information</h3>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <p><strong>Local (4Hr/40KM):</strong> {vehicle.localShort || 'Request a Quote'}</p>
                <p><strong>Local (8Hr/80KM):</strong> {vehicle.localLong || 'Request a Quote'}</p>
                <p><strong>Outstation / KM:</strong> {vehicle.outstation || 'Request a Quote'}</p>
                <p><strong>Driver Batta:</strong> {vehicle.batta || 'Applicable per day'}</p>
              </div>
              <p className="text-[#64748B] pt-1">
                Tolls, parking fees, and interstate permits are billed at actuals unless specified in a package quote.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to={`/booking?vehicle=${encodeURIComponent(vehicle.name)}`}
                className="px-7 py-3 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm"
              >
                Book This Vehicle
              </Link>
              <a
                href={businessData.primaryPhoneHref}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#06283D] text-[#06283D] font-semibold text-sm hover:bg-[#06283D] hover:text-white"
              >
                <Phone className="w-4 h-4" /> Call for Tariff
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
