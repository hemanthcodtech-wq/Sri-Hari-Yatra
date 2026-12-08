import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import logo from '../../assets/logo.png';
import { businessData } from '../../data/businessData';
import { servicesData } from '../../data/servicesData';
import { destinationsData } from '../../data/destinationsData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#031725] text-white border-t border-[#D4A017]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Branding */}
          <div className="lg:col-span-1">
            <img src={logo} alt={businessData.name} className="h-20 w-auto object-contain mb-4 bg-white/95 p-2 rounded-lg" />
            <p className="text-sm text-white/75 leading-relaxed">
              Sri Hari Yatra Tours &amp; Travels helps customers plan comfortable journeys, spiritual tours and memorable travel experiences from Tirupati.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F3D477] mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link to="/" className="hover:text-[#D4A017]">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#D4A017]">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#D4A017]">Services</Link></li>
              <li><Link to="/tour-packages" className="hover:text-[#D4A017]">Tour Packages</Link></li>
              <li><Link to="/fleet" className="hover:text-[#D4A017]">Our Fleet</Link></li>
              <li><Link to="/tariff" className="hover:text-[#D4A017]">Tariff</Link></li>
              <li><Link to="/gallery" className="hover:text-[#D4A017]">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4A017]">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Popular Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F3D477] mb-4">Popular Services</h3>
            <ul className="space-y-2 text-sm text-white/80">
              {servicesData.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="hover:text-[#D4A017]">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Popular Destinations */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F3D477] mb-4">Destinations</h3>
            <ul className="space-y-2 text-sm text-white/80">
              {destinationsData.slice(0, 6).map((d) => (
                <li key={d.slug}>
                  <Link to={`/destinations/${d.slug}`} className="hover:text-[#D4A017]">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#F3D477] mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4A017] shrink-0 mt-1" />
                <span>{businessData.address}</span>
              </div>
              <div className="space-y-1">
                {businessData.phones.map((p) => (
                  <a
                    key={p.number}
                    href={p.href}
                    className="flex items-center gap-2.5 hover:text-[#F3D477]"
                  >
                    <Phone className="w-4 h-4 text-[#D4A017] shrink-0" />
                    <span>{p.number}</span>
                  </a>
                ))}
              </div>
              <a
                href={businessData.emailHref}
                className="flex items-center gap-2.5 hover:text-[#F3D477]"
              >
                <Mail className="w-4 h-4 text-[#D4A017] shrink-0" />
                <span className="break-all">{businessData.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© {new Date().getFullYear()} {businessData.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-[#F3D477]">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-[#F3D477]">Terms &amp; Conditions</Link>
            <Link to="/cancellation-policy" className="hover:text-[#F3D477]">Cancellation Policy</Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#F3D477] hover:text-white"
            >
              Back to Top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
