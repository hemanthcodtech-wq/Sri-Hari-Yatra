import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqData } from '../../data/faqData';

export default function FaqSection({
  title = 'Frequently Asked Questions',
  subtitle = 'Quick answers to common questions about bookings, tariffs, and Tirumala trips.',
  items = faqData,
}) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="py-16 bg-[#FFF9EE]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#D4A017] uppercase">
            FAQ
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#06283D]">{title}</h2>
          {subtitle && <p className="mt-2 text-sm text-[#64748B]">{subtitle}</p>}
        </div>

        <div className="space-y-3">
          {items.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-xl border border-[#D4A017]/20 overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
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
  );
}
