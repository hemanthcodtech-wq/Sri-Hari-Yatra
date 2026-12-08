import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { businessData } from '../data/businessData';
import aboutHeroImg from '../assets/images/tirupati-pilgrimage.jpg';

export default function About() {
  return (
    <>
      <SEO title="About Us" canonicalPath="/about" />
      <PageHero
        title="Your Trusted Companion on Every Journey"
        subtitle={businessData.supportingTagline}
        breadcrumb="About Us"
        bgImage={aboutHeroImg}
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
              OUR STORY
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#06283D]">
              Committed to Comfortable &amp; Memorable Travel from Tirupati
            </h2>
            <p className="mt-4 text-[#64748B] leading-relaxed">
              Based in Tirupati, Andhra Pradesh, {businessData.name} is dedicated to providing reliable car rentals, spiritual pilgrimage tours, local sightseeing, airport transfers and customised outstation packages.
            </p>
            <p className="mt-3 text-[#64748B] leading-relaxed">
              Whether you are visiting Tirumala with family, planning a South India temple circuit, or travelling for business, our focus is on punctuality, clean vehicles and courteous service.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-[#FFF9EE] p-6 rounded-2xl border border-[#D4A017]/30">
              <h3 className="font-serif text-xl font-bold text-[#06283D]">Our Vision</h3>
              <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{businessData.vision}</p>
            </div>
            <div className="bg-[#06283D] text-white p-6 rounded-2xl border border-[#D4A017]/30">
              <h3 className="font-serif text-xl font-bold text-[#F3D477]">Our Mission</h3>
              <p className="mt-2 text-sm text-white/80 leading-relaxed">{businessData.mission}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#FFF9EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
              CORE VALUES
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#06283D]">
              What Guides Every Journey
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessData.coreValues.map((val) => (
              <div key={val.title} className="bg-white p-6 rounded-2xl border border-[#D4A017]/20">
                <CheckCircle2 className="w-6 h-6 text-[#D4A017] mb-3" />
                <h3 className="font-serif text-lg font-bold text-[#06283D]">{val.title}</h3>
                <p className="mt-2 text-sm text-[#64748B]">{val.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#D4A017] text-[#031725] font-semibold text-sm hover:bg-[#b88912] transition-colors"
            >
              Book Your Ride <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
