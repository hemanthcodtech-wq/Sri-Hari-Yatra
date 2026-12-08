import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { packagesData } from '../data/packagesData';
import { useData } from '../context/DataContext';
import { whatsappBooking } from '../data/siteData';
import tirumalaImg from '../assets/images/tirumala-temple.jpg';
import packagesHeroImg from '../assets/images/south-india-temples.jpg';

const categories = [
  'All',
  'Pilgrimage Tours',
  'Local Sightseeing',
  'One-Day Tours',
  'Weekend Trips',
  'Hill Station Tours',
  'South India Tours',
];

const resolveImg = (src, fallback) => src || fallback;

export default function TourPackages() {
  const { tours } = useData();
  const activeTours = tours?.length ? tours : packagesData;
  const [selected, setSelected] = useState('All');
  const [query, setQuery] = useState('');

  const normalizedTours = activeTours.map((pkg, idx) => {
    if (Array.isArray(pkg)) {
      return {
        id: pkg[5] || idx,
        name: pkg[0] || 'Tour Package',
        duration: pkg[1] || 'Flexible',
        route: pkg[2] || '',
        price: pkg[3] || '',
        image: resolveImg(pkg[4], packagesData[idx % packagesData.length]?.image),
        category: 'Tour Package',
        slug: pkg[5] || packagesData[idx % packagesData.length]?.slug || 'tirupati-tirumala-tour',
        destinationsCovered: pkg[2] ? pkg[2].split(/[-→,]/).map((s) => s.trim()).filter(Boolean) : [],
      };
    }
    return {
      ...pkg,
      name: pkg.name || pkg.title || 'Tour Package',
      duration: pkg.duration || 'Flexible',
      image: pkg.image || pkg.image_url || pkg.img || packagesData[idx % packagesData.length]?.image,
      category: pkg.category || 'Tour Package',
      slug: pkg.slug || packagesData[0].slug,
      destinationsCovered: Array.isArray(pkg.destinationsCovered) ? pkg.destinationsCovered : [],
    };
  });

  const filtered = normalizedTours.filter((pkg) => {
    const matchesCat = selected === 'All' || pkg.category === selected;
    const matchesQuery =
      pkg.name.toLowerCase().includes(query.toLowerCase()) ||
      pkg.destinationsCovered.some((d) => d.toLowerCase().includes(query.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <SEO title="Tour Packages" canonicalPath="/tour-packages" />
      <PageHero
        title="Explore More. Experience More."
        subtitle="Curated pilgrimage, family and South India tour packages starting from Tirupati."
        breadcrumb="Tour Packages"
        bgImage={packagesHeroImg}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    selected === cat
                      ? 'bg-[#06283D] text-[#F3D477]'
                      : 'bg-[#FFF9EE] text-[#102A3A] hover:bg-[#D4A017]/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search packages or places..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-full focus:outline-none focus:border-[#D4A017]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((pkg, idx) => {
              const title = pkg.name || pkg.title || 'Tour Package';
              const imgSrc =
                pkg.image ||
                pkg.image_url ||
                pkg.img ||
                packagesData[idx % packagesData.length]?.image;
              const slug = pkg.slug || packagesData[0].slug;
              const duration = pkg.duration || 'Flexible';
              return (
                <div
                  key={pkg.id || pkg.slug || idx}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#D4A017]/60 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <img
                      src={imgSrc}
                      alt={title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = tirumalaImg;
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#031725]/60 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#031725]/90 text-[#F3D477] text-xs font-semibold border border-[#D4A017]/30">
                      {duration}
                    </span>
                    {pkg.price && (
                      <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#D4A017] text-[#031725] text-xs font-bold shadow">
                        {pkg.price}
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-xs font-semibold text-[#377B9F] uppercase tracking-wider">{pkg.category || 'Tour Package'}</span>
                    <h2 className="mt-1 font-serif text-xl font-bold text-[#06283D] group-hover:text-[#D4A017] transition-colors">{title}</h2>
                    <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                      {Array.isArray(pkg.destinationsCovered) && pkg.destinationsCovered.length > 0
                        ? `Covers: ${pkg.destinationsCovered.join(' · ')}`
                        : pkg.description || pkg.shortDescription || ''}
                    </p>
                    <div className="mt-auto pt-5 flex gap-3">
                      <Link
                        to={`/tour-packages/${slug}`}
                        className="flex-1 text-center py-2.5 rounded-lg border border-[#06283D] text-[#06283D] hover:bg-[#06283D] hover:text-white text-xs font-semibold transition-colors"
                      >
                        View Details
                      </Link>
                      <a
                        href={whatsappBooking(`Hello Sri Hari Yatra Tours & Travels, I would like to book the ${title} package.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center py-2.5 rounded-lg bg-[#D4A017] hover:bg-[#b88912] text-[#031725] text-xs font-semibold transition-colors"
                      >
                        Book Now →
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 bg-[#FFF9EE] rounded-2xl border border-[#D4A017]/25 mt-6">
              <p className="font-serif text-xl font-bold text-[#06283D]">No matching tour packages found</p>
              <p className="mt-2 text-sm text-[#64748B]">Try clearing your search or selecting All categories.</p>
              <button
                type="button"
                onClick={() => {
                  setSelected('All');
                  setQuery('');
                }}
                className="mt-5 px-6 py-2.5 rounded-full bg-[#06283D] text-[#F3D477] text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          )}

          <div className="mt-14 bg-[#031725] text-white rounded-2xl p-8 sm:p-10 text-center border border-[#D4A017]/30">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F3D477]">
              Looking for a Customised Itinerary?
            </h3>
            <p className="mt-2 text-sm text-white/80 max-w-xl mx-auto">
              Tell us your preferred temples, hill stations, travel dates, and group size — we will tailor a package just for you.
            </p>
            <Link
              to="/booking"
              className="mt-6 inline-block px-7 py-3 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm transition-colors"
            >
              Plan My Custom Trip →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
