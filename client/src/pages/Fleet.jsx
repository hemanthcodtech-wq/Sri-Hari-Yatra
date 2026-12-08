import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Briefcase, Wind, Loader2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { useData } from '../context/DataContext';
import fleetHeroImg from '../assets/images/premium-suv.jpg';
import { fleetData as staticFleet } from '../data/fleetData';

export default function Fleet() {
  const { fleets, isLoading } = useData();
  const [selected, setSelected] = useState('All Vehicles');

  // use backend data if available, else fall back to static
  const activeFleet = fleets?.length ? fleets : staticFleet;

  // build categories dynamically from actual data
  const categories = ['All Vehicles', ...new Set(activeFleet.map(v => v.category).filter(Boolean))];

  const filtered =
    selected === 'All Vehicles'
      ? activeFleet
      : activeFleet.filter((v) => v.category === selected);

  return (
    <>
      <SEO title="Our Fleet" canonicalPath="/fleet" />
      <PageHero
        title="Comfort That Travels With You"
        subtitle="Well-maintained, air-conditioned hatchbacks, sedans, SUVs and Tempo Travellers for every group size."
        breadcrumb="Our Fleet"
        bgImage={fleetHeroImg}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  selected === cat
                    ? 'bg-[#06283D] text-[#F3D477]'
                    : 'bg-[#FFF9EE] text-[#102A3A] hover:bg-[#D4A017]/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-[#D4A017]" />
            </div>
          )}

          {/* Grid */}
          {!isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((v) => (
                <div
                  key={v.slug || v.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-[#D4A017]/60 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
                >
                  <div className="h-52 bg-slate-50 overflow-hidden">
                    <img
                      src={v.image}
                      alt={v.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-xs font-semibold text-[#D4A017] uppercase">{v.category}</span>
                    <h2 className="mt-1 font-serif text-xl font-bold text-[#06283D]">{v.name}</h2>
                    <p className="mt-2 text-xs text-[#64748B] flex-1 line-clamp-2">{v.overview || v.use}</p>

                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#64748B]">
                      {(v.passengers || v.seats) && (
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-[#377B9F]" /> {v.passengers || v.seats}
                        </span>
                      )}
                      {(v.luggage || v.bags) && (
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5 text-[#377B9F]" /> {v.luggage || v.bags}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Wind className="w-3.5 h-3.5 text-[#377B9F]" /> AC
                      </span>
                    </div>

                    {/* Rates if available from admin */}
                    {(v.local || v.outstation) && (
                      <div className="mt-3 flex gap-3 text-xs">
                        {v.local && (
                          <span className="bg-[#FFF9EE] border border-[#D4A017]/20 px-2 py-1 rounded-lg text-[#06283D] font-semibold">
                            Local: {v.local}
                          </span>
                        )}
                        {v.outstation && (
                          <span className="bg-[#FFF9EE] border border-[#D4A017]/20 px-2 py-1 rounded-lg text-[#06283D] font-semibold">
                            Outstation: {v.outstation}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-5 flex gap-3">
                      <Link
                        to={`/fleet/${v.slug || v.id}`}
                        className="flex-1 text-center py-2.5 rounded-lg border border-[#06283D] text-[#06283D] hover:bg-[#06283D] hover:text-white text-xs font-semibold transition-colors"
                      >
                        View Details
                      </Link>
                      <Link
                        to={`/booking?vehicle=${encodeURIComponent(v.name)}`}
                        className="flex-1 text-center py-2.5 rounded-lg bg-[#D4A017] hover:bg-[#b88912] text-[#031725] text-xs font-semibold transition-colors"
                      >
                        Book Vehicle
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && filtered.length === 0 && (
            <p className="text-center text-[#64748B] py-16">No vehicles found in this category.</p>
          )}
        </div>
      </section>
    </>
  );
}
