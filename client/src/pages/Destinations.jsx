import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { destinationsData } from '../data/destinationsData';
import { useData } from '../context/DataContext';
import destinationsHeroImg from '../assets/images/hill-station.jpg';
import hillStationImg from '../assets/images/hill-station.jpg';

const categories = ['All', 'Spiritual Destinations', 'Heritage Destinations', 'Hill Stations', 'Beach Destinations'];

export default function Destinations() {
  const { destinations } = useData();
  const activeDestinations = destinations?.length ? destinations : destinationsData;
  const [selected, setSelected] = useState('All');

  const normalizedDestinations = activeDestinations.map((d, idx) => {
    const fallback = destinationsData[idx % destinationsData.length];
    if (Array.isArray(d)) {
      return {
        slug: d[0] || fallback.slug,
        name: d[1] || fallback.name,
        tagline: d[2] || fallback.tagline,
        image: d[3] || fallback.image,
        category: fallback.category,
      };
    }
    return {
      ...fallback,
      ...d,
      name: d.name || d.title || fallback.name,
      image: d.image || d.image_url || fallback.image,
    };
  });

  const filtered =
    selected === 'All'
      ? normalizedDestinations
      : normalizedDestinations.filter((d) => d.category === selected);

  return (
    <>
      <SEO title="Destinations" canonicalPath="/destinations" />
      <PageHero
        title="Beautiful Places. Unforgettable Experiences."
        subtitle="Explore sacred temple towns, heritage cities, hill stations and coastal getaways across South India."
        breadcrumb="Destinations"
        bgImage={destinationsHeroImg}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                className="group relative h-72 rounded-2xl overflow-hidden shadow-md"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = hillStationImg;
                  }}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031725]/90 via-[#031725]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-xs uppercase tracking-wider text-[#F3D477] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {dest.category}
                  </span>
                  <h2 className="font-serif text-2xl font-bold mt-1">{dest.name}</h2>
                  <p className="text-xs text-white/80 mt-1">{dest.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
