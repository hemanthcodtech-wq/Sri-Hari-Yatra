import { useState } from 'react';
import { X } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { galleryData } from '../data/galleryData';
import galleryHeroImg from '../assets/images/custom-tour.jpg';

const categories = ['All', 'Our Vehicles', 'Scenic Journeys'];

export default function Gallery() {
  const [selected, setSelected] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered =
    selected === 'All'
      ? galleryData
      : galleryData.filter((item) => item.category === selected);

  return (
    <>
      <SEO title="Gallery" canonicalPath="/gallery" />
      <PageHero
        title="Moments From Our Journeys"
        subtitle="Explore our fleet, sacred temples and scenic South Indian routes."
        breadcrumb="Gallery"
        bgImage={galleryHeroImg}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightbox(item)}
                className="group relative h-64 rounded-2xl overflow-hidden shadow-sm text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031725]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-sm font-semibold">{item.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white hover:text-[#F3D477]"
            aria-label="Close Lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={lightbox.image}
            alt={lightbox.title}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}
    </>
  );
}
