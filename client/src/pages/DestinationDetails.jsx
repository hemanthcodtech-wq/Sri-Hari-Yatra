import { useParams, Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { destinationsData } from '../data/destinationsData';
import { useData } from '../context/DataContext';
import hillStationImg from '../assets/images/hill-station.jpg';

export default function DestinationDetails() {
  const { slug } = useParams();
  const { destinations } = useData();
  const rawList = destinations?.length ? destinations : destinationsData;

  const normalizedList = rawList.map((d, idx) => {
    const fallback = destinationsData[idx % destinationsData.length];
    if (Array.isArray(d)) {
      return {
        ...fallback,
        slug: d[0] || fallback.slug,
        name: d[1] || fallback.name,
        tagline: d[2] || `Explore ${d[1] || 'this destination'} with Sri Hari Yatra`,
        image: d[3] || hillStationImg,
        overview:
          d[2] ||
          `Plan a comfortable journey to ${d[1] || 'this destination'} from Tirupati with Sri Hari Yatra Tours & Travels.`,
      };
    }
    return {
      ...fallback,
      ...d,
      name: d.name || d.title || fallback.name,
      image: d.image || d.image_url || hillStationImg,
    };
  });

  const dest =
    normalizedList.find((d) => d.slug === slug) ||
    destinationsData.find((d) => d.slug === slug);

  if (!dest) {
    return (
      <div className="py-24 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#06283D]">Destination Not Found</h1>
        <Link to="/destinations" className="mt-4 inline-block text-[#D4A017] font-semibold">
          ← Back to Destinations
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={dest.name} description={dest.overview} canonicalPath={`/destinations/${dest.slug}`} />
      <PageHero
        title={dest.name}
        subtitle={dest.tagline}
        breadcrumb={dest.name}
        bgImage={dest.image}
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#06283D]">Overview</h2>
            <p className="mt-3 text-[#64748B] leading-relaxed">{dest.overview}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#FFF9EE] p-6 rounded-2xl border border-[#D4A017]/20">
              <h3 className="font-serif text-xl font-bold text-[#06283D] mb-4">Popular Attractions</h3>
              <ul className="space-y-2.5 text-sm text-[#102A3A]">
                {dest.attractions.map((a) => (
                  <li key={a} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4A017]" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#06283D] text-white p-6 rounded-2xl">
              <h3 className="font-serif text-xl font-bold text-[#F3D477] mb-2">Best Time to Visit</h3>
              <p className="text-sm text-white/80 leading-relaxed mb-5">{dest.bestTime}</p>
              <h4 className="font-semibold text-sm text-[#F3D477] mb-2">Travel Tips</h4>
              <ul className="space-y-1.5 text-sm text-white/80 list-disc list-inside">
                {dest.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-center pt-4">
            <Link
              to={`/booking?destination=${encodeURIComponent(dest.name)}`}
              className="inline-block px-8 py-3.5 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm"
            >
              Book Your Trip to {dest.name}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
