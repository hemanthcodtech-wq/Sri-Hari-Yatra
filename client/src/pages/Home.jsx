import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Phone,
  Users,
  Briefcase,
  Wind,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import HeroSlider from '../components/home/HeroSlider';
import QuickBookingWidget from '../components/home/QuickBookingWidget';
import RevealText from '../components/animations/RevealText';
import RevealImage from '../components/animations/RevealImage';
import StaggerContainer from '../components/animations/StaggerContainer';
import AnimatedRoute from '../components/animations/AnimatedRoute';
import MagneticButton from '../components/animations/MagneticButton';
import { businessData } from '../data/businessData';
import { servicesData } from '../data/servicesData';
import { packagesData } from '../data/packagesData';
import { fleetData } from '../data/fleetData';
import { destinationsData } from '../data/destinationsData';
import { galleryData } from '../data/galleryData';
import { faqData } from '../data/faqData';
import { whatsappBooking } from '../data/siteData';
import { useData } from '../context/DataContext';
import tirumalaImg from '../assets/images/tirumala-temple.jpg';
import tirupatiPilgrimageImg from '../assets/images/tirupati-pilgrimage.jpg';
import logo from '../assets/logo.png';

export default function Home() {
  const { tours, fleets, destinations } = useData();
  const [openFaq, setOpenFaq] = useState(0);

  const rawFleet = fleets?.length ? fleets : fleetData;
  const popularFleet = rawFleet.slice(0, 6).map((v, idx) => {
    const fallback = fleetData[idx % fleetData.length];
    return {
      ...fallback,
      ...v,
      name: v.name || v.title || fallback.name,
      category: v.category || fallback.category,
      passengers: v.passengers || v.capacity || fallback.passengers,
      luggage: v.luggage || fallback.luggage,
      ac: v.ac || fallback.ac,
      image: v.image || v.image_url || v.img || fallback.image,
      slug: v.slug || v.id || fallback.slug,
    };
  });

  const rawDestinations = destinations?.length ? destinations : destinationsData;
  const popularDestinations = rawDestinations.slice(0, 8).map((d, idx) => {
    const fallback = destinationsData[idx % destinationsData.length];
    if (Array.isArray(d)) {
      return {
        slug: d[0] || fallback.slug,
        name: d[1] || fallback.name,
        category: d[2] || fallback.category,
        image: d[3] || fallback.image,
      };
    }
    return {
      ...fallback,
      ...d,
      name: d.name || d.title || fallback.name,
      image: d.image || d.image_url || d.img || fallback.image,
      slug: d.slug || d.id || fallback.slug,
    };
  });

  const rawTours = tours?.length ? tours : packagesData;
  const popularPackages = rawTours.slice(0, 6).map((pkg, idx) => {
    const fallback = packagesData[idx % packagesData.length];
    if (Array.isArray(pkg)) {
      return {
        id: pkg[5] || idx,
        name: pkg[0] || fallback.name,
        duration: pkg[1] || fallback.duration,
        route: pkg[2] || '',
        price: pkg[3] || '',
        image: pkg[4] || fallback.image,
        category: 'Tour Package',
        startingLocation: 'Tirupati',
        slug: pkg[5] || fallback.slug,
        destinationsCovered: pkg[2]
          ? pkg[2].split(/[-→,]/).map((s) => s.trim()).filter(Boolean)
          : fallback.destinationsCovered,
      };
    }
    return {
      ...fallback,
      ...pkg,
      name: pkg.name || pkg.title || fallback.name,
      image: pkg.image || pkg.image_url || pkg.img || fallback.image,
      slug: pkg.slug || pkg.id || fallback.slug,
      destinationsCovered: Array.isArray(pkg.destinationsCovered)
        ? pkg.destinationsCovered
        : fallback.destinationsCovered,
    };
  });

  return (
    <>
      <SEO canonicalPath="/" />
      <HeroSlider />
      <QuickBookingWidget />

      {/* Section 3: Welcome */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <RevealText>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
              WELCOME TO SRI HARI YATRA
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#06283D] leading-snug">
              More Than a Ride, It’s a Journey to Remember
            </h2>
            <p className="mt-4 text-[#64748B] leading-relaxed">
              Sri Hari Yatra Tours &amp; Travels is dedicated to creating comfortable and memorable travel experiences from Tirupati. Whether you are planning a spiritual journey, a family vacation, a local sightseeing trip or an outstation journey, our aim is to make your travel experience convenient and enjoyable.
            </p>
            <p className="mt-3 text-[#64748B] leading-relaxed">
              Discover beautiful destinations, sacred temples and scenic landscapes while we help you plan your journey.
            </p>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#06283D] text-[#F3D477] font-semibold text-sm hover:bg-[#031725] transition-colors"
            >
              Discover Our Story <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealText>
          <div className="relative">
            <RevealImage className="rounded-2xl overflow-hidden shadow-xl border-2 border-[#D4A017]/30">
              <img
                src={tirumalaImg}
                alt="Sacred temple architecture in South India"
                className="w-full h-80 md:h-[420px] object-cover"
                loading="lazy"
              />
            </RevealImage>
            <div className="hidden sm:block absolute -bottom-6 -left-6 bg-[#06283D] text-white p-5 rounded-xl shadow-xl border border-[#D4A017]/40 max-w-xs">
              <p className="font-serif text-lg text-[#F3D477] font-semibold">
                {businessData.tagline}
              </p>
              <p className="text-xs text-white/75 mt-1">Tirupati, Andhra Pradesh</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Travel Services */}
      <section className="py-16 md:py-24 bg-[#FFF9EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
              OUR SERVICES
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#06283D]">
              Travel Solutions for Every Journey
            </h2>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.slice(0, 7).map((service) => (
              <div
                key={service.slug}
                className="group bg-white rounded-2xl overflow-hidden border border-[#D4A017]/20 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm border border-[#D4A017]/30">
                    <img src={logo} alt="Sri Hari Yatra" className="h-6 w-auto object-contain" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#06283D]">{service.title}</h3>
                  <p className="mt-2 text-sm text-[#64748B] line-clamp-2">{service.shortDescription}</p>
                  <Link
                    to={`/services/${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4A017] hover:text-[#06283D] transition-colors"
                  >
                    Explore Service <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </StaggerContainer>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#06283D] text-[#06283D] hover:bg-[#06283D] hover:text-white font-semibold text-sm transition-colors"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Popular Tour Packages */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
                CURATED ITINERARIES
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#06283D]">
                Discover Our Most Popular Journeys
              </h2>
            </div>
            <Link
              to="/tour-packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06283D] hover:text-[#D4A017]"
            >
              Explore All Packages <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {popularPackages.map((pkg) => (
              <div
                key={pkg.id || pkg.slug}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#D4A017]/50 shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = tirumalaImg;
                    }}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#031725]/85 text-[#F3D477] text-xs font-medium">
                    {pkg.duration}
                  </span>
                  {pkg.price && (
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#D4A017] text-[#031725] text-xs font-bold shadow">
                      {pkg.price}
                    </span>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-semibold text-[#377B9F] uppercase tracking-wider">
                    {pkg.category}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-bold text-[#06283D]">{pkg.name}</h3>
                  <p className="mt-2 text-xs text-[#64748B]">
                    From <strong className="text-[#102A3A]">{pkg.startingLocation}</strong>
                    {pkg.destinationsCovered?.length ? ` · ${pkg.destinationsCovered.slice(0, 3).join(', ')}` : ''}
                  </p>
                  <div className="mt-auto pt-5 flex items-center gap-3">
                    <Link
                      to={`/tour-packages/${pkg.slug}`}
                      className="flex-1 text-center py-2.5 rounded-lg border border-[#06283D] text-[#06283D] hover:bg-[#06283D] hover:text-white text-xs font-semibold transition-colors"
                    >
                      View Details
                    </Link>
                    <a
                      href={whatsappBooking(`Hello Sri Hari Yatra Tours & Travels, I would like to book the ${pkg.name} package.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2.5 rounded-lg bg-[#D4A017] hover:bg-[#b88912] text-[#031725] text-xs font-semibold transition-colors"
                    >
                      Book Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 6: Tirupati Pilgrimage Special */}
      <section className="py-16 md:py-24 bg-[#031725] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#F3D477] uppercase">
              <Sparkles className="w-4 h-4" /> TIRUPATI PILGRIMAGE SPECIAL
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-white">
              A Sacred Journey Begins Here
            </h2>
            <p className="mt-4 text-white/80 leading-relaxed">
              Discover the spiritual beauty of Tirupati and its surrounding sacred destinations. Plan a comfortable journey to renowned temples and experience the cultural heritage of South India.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/90">
              {[
                'Sri Venkateswara Temple, Tirumala',
                'Sri Padmavathi Ammavari Temple',
                'Sri Govindaraja Swamy Temple',
                'Kapila Theertham',
                'Sri Kalyana Venkateswara Swamy Temple',
                'Srikalahasti Temple',
                'Kanipakam Vinayaka Temple',
              ].map((temple) => (
                <div key={temple} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A017] shrink-0" />
                  <span>{temple}</span>
                </div>
              ))}
            </div>
            <Link
              to="/tour-packages"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm transition-colors"
            >
              Explore Spiritual Tours <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#D4A017]/30 shadow-2xl">
            <img
              src={tirupatiPilgrimageImg}
              alt="Tirumala Sacred Hills"
              className="w-full h-80 md:h-[420px] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Section 7: Our Fleet */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
              OUR FLEET
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#06283D]">
              Choose Your Perfect Travel Companion
            </h2>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {popularFleet.map((v, idx) => (
              <div
                key={`${v.id || v.slug}-${idx}`}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#D4A017]/60 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="h-48 bg-slate-50 overflow-hidden">
                  <img
                    src={v.image}
                    alt={v.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-semibold text-[#D4A017] uppercase">{v.category}</span>
                  <h3 className="mt-1 font-serif text-xl font-bold text-[#06283D]">{v.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#64748B]">
                    <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#377B9F]" /> {v.passengers}</span>
                    <span className="inline-flex items-center gap-1"><Briefcase className="w-3.5 h-3.5 text-[#377B9F]" /> {v.luggage}</span>
                    <span className="inline-flex items-center gap-1"><Wind className="w-3.5 h-3.5 text-[#377B9F]" /> {v.ac}</span>
                  </div>
                  <div className="mt-auto pt-5 flex gap-3">
                    <Link
                      to={`/fleet/${v.slug}`}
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
          </StaggerContainer>

          <div className="mt-10 text-center">
            <Link
              to="/fleet"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#06283D] text-[#06283D] hover:bg-[#06283D] hover:text-white font-semibold text-sm transition-colors"
            >
              View Complete Fleet <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 8: Why Choose Us */}
      <section className="py-16 md:py-24 bg-[#FFF9EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
              WHY CHOOSE US
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#06283D]">
              Making Every Journey Special
            </h2>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessData.whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="bg-white p-6 rounded-2xl border border-[#D4A017]/20 shadow-sm"
              >
                <CheckCircle2 className="w-6 h-6 text-[#D4A017] mb-3" />
                <h3 className="font-serif text-lg font-bold text-[#06283D]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 9: Explore Popular Destinations */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
                DESTINATIONS
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#06283D]">
                Explore Popular Destinations
              </h2>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06283D] hover:text-[#D4A017]"
            >
              View All Destinations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {popularDestinations.map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                className="group relative h-60 rounded-2xl overflow-hidden shadow-md"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031725]/90 via-[#031725]/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] uppercase tracking-wider text-[#F3D477] flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {dest.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold mt-0.5">{dest.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: 4-Step Booking Process */}
      <section className="py-16 md:py-24 bg-[#06283D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#F3D477] uppercase">
              HOW IT WORKS
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-white">
              Your Journey in Four Simple Steps
            </h2>
          </div>

          <AnimatedRoute />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {businessData.bookingSteps.map((s) => (
              <div
                key={s.step}
                className="bg-[#031725] p-6 rounded-2xl border border-[#D4A017]/30 relative"
              >
                <span className="font-serif text-3xl font-bold text-[#D4A017]">{s.step}</span>
                <h3 className="mt-3 font-serif text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-white/75">{s.description}</p>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 11: Customised Tour Packages */}
      <section className="py-16 bg-[#FFF9EE] border-y border-[#D4A017]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#06283D]">
            Your Destination. Your Schedule. Your Journey.
          </h2>
          <p className="mt-4 text-[#64748B] leading-relaxed">
            Every traveller has different plans. Share your preferred destinations, travel dates, passenger count and vehicle requirements, and let us help you plan a suitable travel itinerary.
          </p>
          <Link
            to="/booking"
            className="mt-7 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm transition-colors shadow-md"
          >
            Plan My Trip <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Section 13: Customer Testimonials */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
            GUEST EXPERIENCES
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#06283D]">
            Journeys Shared, Memories Cherished
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#64748B] max-w-2xl mx-auto">
            We value every family, pilgrim, and traveller who chooses Sri Hari Yatra Tours &amp; Travels. Share your journey experience with us.
          </p>
          <Link
            to="/testimonials"
            className="mt-6 inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#06283D] text-[#06283D] hover:bg-[#06283D] hover:text-white font-semibold text-sm transition-colors"
          >
            Share Your Experience <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Section 14: Gallery Preview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
                GALLERY
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#06283D]">
                Moments From Our Journeys
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#06283D] hover:text-[#D4A017]"
            >
              View Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryData.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group relative h-52 rounded-xl overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 15: FAQ */}
      <section className="py-16 md:py-24 bg-[#FFF9EE]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
              FAQ
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#06283D]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqData.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl border border-[#D4A017]/20 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-[#06283D] text-sm sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D4A017] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 text-sm text-[#64748B] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 16: Final Booking CTA */}
      <section className="py-16 md:py-20 bg-[#031725] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Your Next Adventure Starts Here
          </h2>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto">
            From sacred destinations to scenic getaways, let Sri Hari Yatra Tours &amp; Travels help you plan your next journey.
          </p>
          <p className="mt-4 font-serif text-2xl font-bold text-[#F3D477]">
            {businessData.primaryPhone}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <MagneticButton>
              <Link
                to="/booking"
                data-cursor="BOOK"
                className="inline-block px-8 py-3.5 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm transition-colors"
              >
                Book Your Ride
              </Link>
            </MagneticButton>
            <a
              href={businessData.primaryPhoneHref}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-[#F3D477]/60 text-white hover:bg-white/10 font-semibold text-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D4A017]" /> Call Us Now
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
