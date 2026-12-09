import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  Car,
  Compass,
  ArrowRight,
} from 'lucide-react';
import logo from '../../assets/logo.png';
import { businessData } from '../../data/businessData';
import { servicesData } from '../../data/servicesData';
import { packagesData } from '../../data/packagesData';
import { destinationsData } from '../../data/destinationsData';
import { useData } from '../../context/DataContext';
import MagneticButton from '../animations/MagneticButton';

export default function Header() {
  const { tours, destinations } = useData();
  const activeTours = tours?.length ? tours : packagesData;
  const activeDestinations = destinations?.length ? destinations : destinationsData;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    if (window.__lenis) {
      if (mobileOpen) {
        window.__lenis.stop();
      } else {
        window.__lenis.start();
      }
    }
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [mobileOpen]);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 flex items-center gap-1 py-2 relative ${
      isActive
        ? 'text-[#D4A017] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#D4A017]'
        : 'text-[#102A3A] hover:text-[#D4A017]'
    }`;

  return (
    <>
    <header className="sticky top-0 z-50 w-full">
      {/* Top Information Bar */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="bg-[#031725] text-white text-xs py-2 border-b border-[#D4A017]/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-6 min-w-0">
            <a
              href={businessData.primaryPhoneHref}
              className="group flex items-center gap-1.5 font-medium hover:text-[#F3D477] transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4A017] transition-transform duration-300 group-hover:rotate-12" />
              <span>{businessData.primaryPhone}</span>
            </a>
            <a
              href={businessData.emailHref}
              className="group hidden sm:flex items-center gap-1.5 hover:text-[#F3D477] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#D4A017] transition-transform duration-300 group-hover:scale-110" />
              <span>{businessData.email}</span>
            </a>
            <span className="hidden md:flex items-center gap-1.5 text-white/80">
              <MapPin className="w-3.5 h-3.5 text-[#D4A017]" />
              <span>Tirupati, Andhra Pradesh</span>
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="sm:hidden flex items-center gap-1 text-[11px] text-white/75">
              <MapPin className="w-3 h-3 text-[#D4A017]" />
              <span>Tirupati</span>
            </span>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={businessData.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#D4A017]/15 border border-[#D4A017]/40 text-[#F3D477] hover:bg-[#D4A017] hover:text-[#031725] font-medium transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Main Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 py-2 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src={logo}
              alt={businessData.name}
              className="h-16 sm:h-20 w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/about" className={navLinkClass}>About Us</NavLink>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink to="/services" className={navLinkClass} aria-expanded={openDropdown === 'services'}>
                Services
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'services' ? 'rotate-180 text-[#D4A017]' : ''
                  }`}
                />
              </NavLink>
              <AnimatePresence>
                {openDropdown === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute left-0 top-full pt-2 w-80 z-50"
                  >
                    <div className="bg-white rounded-2xl shadow-2xl border border-[#D4A017]/30 overflow-hidden">
                      <div className="bg-[#031725] px-4 py-2.5 border-b border-[#D4A017]/25">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F3D477] uppercase">
                          Our Travel Services
                        </span>
                      </div>
                      <div className="py-1.5 divide-y divide-slate-100">
                        {servicesData.slice(0, 6).map((s) => (
                          <Link
                            key={s.slug}
                            to={`/services/${s.slug}`}
                            className="group flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#FFF9EE] transition-colors"
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <Car className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#06283D] group-hover:text-[#D4A017] truncate">
                                  {s.title}
                                </p>
                                <p className="text-[11px] text-[#64748B] truncate">{s.category}</p>
                              </div>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[#D4A017] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                          </Link>
                        ))}
                      </div>
                      <Link
                        to="/services"
                        className="flex items-center justify-between px-4 py-2.5 bg-[#FFF9EE] text-xs font-semibold text-[#06283D] border-t border-[#D4A017]/20 hover:bg-[#D4A017] hover:text-[#031725] transition-colors"
                      >
                        <span>View All Services</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Tour Packages Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('packages')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink to="/tour-packages" className={navLinkClass} aria-expanded={openDropdown === 'packages'}>
                Tour Packages
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'packages' ? 'rotate-180 text-[#D4A017]' : ''
                  }`}
                />
              </NavLink>
              <AnimatePresence>
                {openDropdown === 'packages' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute left-0 top-full pt-2 w-80 z-50"
                  >
                    <div className="bg-white rounded-2xl shadow-2xl border border-[#D4A017]/30 overflow-hidden">
                      <div className="bg-[#031725] px-4 py-2.5 border-b border-[#D4A017]/25">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F3D477] uppercase">
                          Popular Tour Packages
                        </span>
                      </div>
                      <div className="py-1.5 divide-y divide-slate-100">
                        {activeTours.slice(0, 6).map((p, idx) => {
                          const name = Array.isArray(p) ? p[0] : (p.name || p.title);
                          const duration = Array.isArray(p) ? p[1] : p.duration;
                          const slug = Array.isArray(p)
                            ? (packagesData[idx % packagesData.length]?.slug || 'tirupati-tirumala-tour')
                            : (p.slug || packagesData[0].slug);
                          return (
                            <Link
                              key={slug + idx}
                              to={`/tour-packages/${slug}`}
                              className="group flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#FFF9EE] transition-colors"
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                <Compass className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                                <div className="min-w-0">
                                  <p className="text-sm font-medium text-[#06283D] group-hover:text-[#D4A017] truncate">
                                    {name}
                                  </p>
                                  {duration && (
                                    <p className="text-[11px] text-[#64748B] truncate">{duration}</p>
                                  )}
                                </div>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-[#D4A017] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        to="/tour-packages"
                        className="flex items-center justify-between px-4 py-2.5 bg-[#FFF9EE] text-xs font-semibold text-[#06283D] border-t border-[#D4A017]/20 hover:bg-[#D4A017] hover:text-[#031725] transition-colors"
                      >
                        <span>View All Tour Packages</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Destinations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('destinations')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink to="/destinations" className={navLinkClass} aria-expanded={openDropdown === 'destinations'}>
                Destinations
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'destinations' ? 'rotate-180 text-[#D4A017]' : ''
                  }`}
                />
              </NavLink>
              <AnimatePresence>
                {openDropdown === 'destinations' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute left-0 top-full pt-2 w-72 z-50"
                  >
                    <div className="bg-white rounded-2xl shadow-2xl border border-[#D4A017]/30 overflow-hidden">
                      <div className="bg-[#031725] px-4 py-2.5 border-b border-[#D4A017]/25">
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F3D477] uppercase">
                          Explore Destinations
                        </span>
                      </div>
                      <div className="py-1.5 divide-y divide-slate-100">
                        {activeDestinations.slice(0, 6).map((d, idx) => {
                          const name = Array.isArray(d)
                            ? d[1]
                            : typeof d === 'string'
                              ? d
                              : d.name || d.title || d.city || d.destination || d.place || d.label || 'Destination';
                          const subtitle = Array.isArray(d) ? d[2] : d?.category;
                          const slug = Array.isArray(d)
                            ? d[0]
                            : d?.slug || destinationsData[idx % destinationsData.length]?.slug || 'tirupati';
                          return (
                            <Link
                              key={slug + idx}
                              to={`/destinations/${slug}`}
                              className="group flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#FFF9EE] transition-colors"
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                <MapPin className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" />
                                <div className="min-w-0">
                                  <p className="text-sm font-medium text-[#06283D] group-hover:text-[#D4A017] truncate">
                                    {name}
                                  </p>
                                  {subtitle && (
                                    <p className="text-[11px] text-[#64748B] truncate">{subtitle}</p>
                                  )}
                                </div>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-[#D4A017] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        to="/destinations"
                        className="flex items-center justify-between px-4 py-2.5 bg-[#FFF9EE] text-xs font-semibold text-[#06283D] border-t border-[#D4A017]/20 hover:bg-[#D4A017] hover:text-[#031725] transition-colors"
                      >
                        <span>Explore All Destinations</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/fleet" className={navLinkClass}>Our Fleet</NavLink>
            <NavLink to="/tariff" className={navLinkClass}>Tariff</NavLink>
            <NavLink to="/gallery" className={navLinkClass}>Gallery</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <MagneticButton>
              <Link
                to="/booking"
                data-cursor="BOOK"
                className="inline-block px-5 py-2.5 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold text-sm transition-all shadow-sm hover:shadow-md"
              >
                Book Your Ride
              </Link>
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-[#06283D] hover:bg-slate-100"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-[#031725] text-white overflow-y-auto lg:hidden flex flex-col"
          >
            {/* Mobile Overlay Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4A017]/25 bg-[#06283D]/60">
              <Link to="/" onClick={() => setMobileOpen(false)} className="bg-white/95 px-3 py-1.5 rounded-xl">
                <img src={logo} alt={businessData.name} className="h-11 w-auto object-contain" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-full border border-[#D4A017]/40 text-[#F3D477] hover:bg-[#D4A017] hover:text-[#031725] transition-colors"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col p-6 space-y-1 flex-1">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/services', label: 'Services' },
                { to: '/tour-packages', label: 'Tour Packages' },
                { to: '/destinations', label: 'Destinations' },
                { to: '/fleet', label: 'Our Fleet' },
                { to: '/tariff', label: 'Tariff' },
                { to: '/products', label: 'Products' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/testimonials', label: 'Testimonials' },
                { to: '/contact', label: 'Contact Us' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between text-base font-medium py-3 border-b border-white/10 hover:text-[#F3D477] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4A017]/70" />
                </Link>
              ))}
              <Link
                to="/booking"
                onClick={() => setMobileOpen(false)}
                className="mt-6 w-full text-center py-3.5 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] font-semibold shadow-lg"
              >
                Book Your Ride
              </Link>
            </nav>

            {/* Mobile Overlay Footer Contact */}
            <div className="px-6 py-5 bg-[#06283D]/50 border-t border-[#D4A017]/20 space-y-2 text-xs text-white/80">
              <a href={businessData.primaryPhoneHref} className="flex items-center gap-2 hover:text-[#F3D477]">
                <Phone className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>{businessData.primaryPhone}</span>
              </a>
              <a href={businessData.emailHref} className="flex items-center gap-2 hover:text-[#F3D477]">
                <Mail className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>{businessData.email}</span>
              </a>
              <p className="flex items-center gap-2 text-white/65">
                <MapPin className="w-3.5 h-3.5 text-[#D4A017]" />
                <span>Tirupati, Andhra Pradesh</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
