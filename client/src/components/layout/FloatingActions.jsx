import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CalendarCheck, ArrowUp } from 'lucide-react';
import { businessData } from '../../data/businessData';

export default function FloatingActions() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* Desktop Floating Buttons */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
        <a
          href={businessData.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
        <a
          href={businessData.primaryPhoneHref}
          aria-label="Call Us Now"
          className="w-12 h-12 rounded-full bg-[#06283D] hover:bg-[#031725] text-[#F3D477] border border-[#D4A017]/40 shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <Phone className="w-5 h-5" />
        </a>
        <Link
          to="/booking"
          aria-label="Book Your Ride"
          className="w-12 h-12 rounded-full bg-[#D4A017] hover:bg-[#b88912] text-[#031725] shadow-lg flex items-center justify-center transition-transform hover:scale-105"
        >
          <CalendarCheck className="w-5 h-5" />
        </Link>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to Top"
          className="w-12 h-12 rounded-full bg-white hover:bg-slate-100 text-[#06283D] border border-slate-200 shadow-md flex items-center justify-center transition-transform hover:scale-105"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#031725] border-t border-[#D4A017]/30 grid grid-cols-3 text-xs font-medium text-white">
        <a
          href={businessData.primaryPhoneHref}
          className="flex items-center justify-center gap-1.5 py-3 border-r border-white/10 hover:bg-[#06283D]"
        >
          <Phone className="w-4 h-4 text-[#D4A017]" />
          <span>Call Us</span>
        </a>
        <a
          href={businessData.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3 border-r border-white/10 hover:bg-[#06283D]"
        >
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span>WhatsApp</span>
        </a>
        <Link
          to="/booking"
          className="flex items-center justify-center gap-1.5 py-3 bg-[#D4A017] text-[#031725] font-semibold"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>Book Now</span>
        </Link>
      </div>
    </>
  );
}
