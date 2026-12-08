import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { servicesData } from '../data/servicesData';
import logo from '../assets/logo.png';
import servicesHeroImg from '../assets/images/scenic-highway.jpg';

const categories = ['All', 'Car Rentals', 'Transfers', 'Sightseeing', 'Pilgrimage', 'Tours', 'Corporate'];

export default function Services() {
  const [selected, setSelected] = useState('All');

  const filtered =
    selected === 'All'
      ? servicesData
      : servicesData.filter((s) => s.category === selected);

  return (
    <>
      <SEO title="Our Services" canonicalPath="/services" />
      <PageHero
        title="Travel Services Designed Around You"
        subtitle="Reliable car rentals, airport transfers, Tirupati sightseeing and South India temple tours."
        breadcrumb="Services"
        bgImage={servicesHeroImg}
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
            {filtered.map((s) => (
              <div
                key={s.slug}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#D4A017]/50 shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm border border-[#D4A017]/30">
                    <img src={logo} alt="Sri Hari Yatra" className="h-6 w-auto object-contain" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-semibold text-[#D4A017] uppercase">{s.category}</span>
                  <h2 className="mt-1 font-serif text-xl font-bold text-[#06283D]">{s.title}</h2>
                  <p className="mt-2 text-sm text-[#64748B] flex-1">{s.shortDescription}</p>
                  <Link
                    to={`/services/${s.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#06283D] hover:text-[#D4A017]"
                  >
                    Explore Service <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
