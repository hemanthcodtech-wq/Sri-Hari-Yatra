import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import tirumalaImg from '../../assets/images/tirumala-temple.jpg';
import premiumSuvImg from '../../assets/images/premium-suv.jpg';
import hillStationImg from '../../assets/images/hill-station.jpg';

const slides = [
  {
    eyebrow: 'YOUR TRAVEL PARTNER IN TIRUPATI',
    title: 'Every Journey Begins With Trust',
    description:
      'Experience comfortable travel, spiritual journeys and memorable destinations with Sri Hari Yatra Tours & Travels.',
    primaryCta: { label: 'Book Your Ride', to: '/booking' },
    secondaryCta: { label: 'Explore Tour Packages', to: '/tour-packages' },
    image: tirumalaImg,
  },
  {
    eyebrow: 'SACRED PILGRIMAGE TOURS',
    title: 'Discover Sacred Destinations',
    description:
      'Explore spiritual destinations and experience the beauty of India’s rich cultural heritage.',
    primaryCta: { label: 'Explore Pilgrimage Tours', to: '/tour-packages' },
    secondaryCta: { label: 'Enquire Now', to: '/contact' },
    image: hillStationImg,
  },
  {
    eyebrow: 'PREMIUM FLEET & CHAUFFEURS',
    title: 'Comfortable Rides. Memorable Journeys.',
    description:
      'Discover convenient travel options for local trips, family holidays and outstation journeys.',
    primaryCta: { label: 'Explore Our Fleet', to: '/fleet' },
    secondaryCta: { label: 'Book Now', to: '/booking' },
    image: premiumSuvImg,
  },
];

export default function HeroSlider() {
  return (
    <section className="relative h-[560px] md:h-[640px] w-full overflow-hidden bg-[#031725]">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-full w-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className="relative h-full w-full flex items-center">
              <div
                className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[6000ms]"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#031725]/70 via-[#06283D]/35 to-transparent" />

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12">
                <div className="max-w-2xl">
                  <span className="inline-block text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#F3D477] uppercase mb-3">
                    {slide.eyebrow}
                  </span>
                  <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
                    {slide.title}
                  </h1>
                  <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
                    {slide.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link
                      to={slide.primaryCta.to}
                      className="px-7 py-3.5 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm transition-all shadow-lg"
                    >
                      {slide.primaryCta.label}
                    </Link>
                    <Link
                      to={slide.secondaryCta.to}
                      className="px-7 py-3.5 rounded-full border border-[#F3D477]/60 text-white hover:bg-white/10 font-medium text-sm transition-all"
                    >
                      {slide.secondaryCta.label}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
