import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import defaultHeroImg from '../../assets/images/scenic-highway.jpg';

export default function PageHero({ title, subtitle, breadcrumb, bgImage = defaultHeroImg }) {
  return (
    <section className="page-hero relative bg-[#031725] text-white py-24 md:py-32 overflow-hidden">

      {/* Background Image */}
      {bgImage && (
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      )}

      {/* Layered Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#031725]/65 via-[#06283D]/45 to-[#031725]/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#031725]/60 via-transparent to-transparent" />

      {/* Decorative gold orbs */}
      <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-[#D4A017]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-[#377B9F]/8 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Breadcrumb */}
        {breadcrumb && (
          <nav
            className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#F3D477]/80 mb-5 animate-fade-in"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="flex items-center gap-1 hover:text-[#F3D477] transition-colors">
              <Home className="w-3 h-3" /> Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D4A017]/60" />
            <span className="text-white/80">{breadcrumb}</span>
          </nav>
        )}

        {/* Title */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight animate-fade-up">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed animate-fade-up delay-100">
            {subtitle}
          </p>
        )}

        {/* Gold divider */}
        <div className="mt-7 flex items-center justify-center gap-3 animate-fade-up delay-200">
          <div className="w-8 h-px bg-[#D4A017]/40" />
          <div className="w-2 h-2 rounded-full bg-[#D4A017]" />
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#D4A017] to-[#F3D477]" />
          <div className="w-2 h-2 rounded-full bg-[#D4A017]" />
          <div className="w-8 h-px bg-[#D4A017]/40" />
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-10">
          <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
