import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { packagesData } from '../data/packagesData';
import testimonialsHeroImg from '../assets/images/local-sightseeing.jpg';

export default function Testimonials() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <SEO title="Testimonials" canonicalPath="/testimonials" />
      <PageHero
        title="Journeys Shared, Memories Cherished"
        subtitle="Share your travel experience with Sri Hari Yatra Tours & Travels."
        breadcrumb="Testimonials"
        bgImage={testimonialsHeroImg}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-[#FFF9EE] p-6 rounded-2xl border border-[#D4A017]/25 text-center">
            <p className="text-sm text-[#64748B]">
              We only publish verified customer reviews. If you have travelled with us recently, we welcome your feedback below.
            </p>
          </div>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
              <h2 className="font-serif text-xl font-bold text-[#06283D]">Thank You for Your Feedback</h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Your review has been submitted for moderation before public display.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4"
            >
              <h2 className="font-serif text-2xl font-bold text-[#06283D]">Submit Your Review</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Customer Name *</label>
                  <input type="text" required className="w-full p-2.5 text-sm border border-slate-200 rounded-lg" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Travel Package</label>
                  <select className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white">
                    {packagesData.map((p) => (
                      <option key={p.slug}>{p.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Rating</label>
                <select className="w-full p-2.5 text-sm border border-slate-200 rounded-lg bg-white">
                  <option>5 Stars - Excellent</option>
                  <option>4 Stars - Very Good</option>
                  <option>3 Stars - Good</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Your Review *</label>
                <textarea rows="4" required className="w-full p-2.5 text-sm border border-slate-200 rounded-lg" />
              </div>
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-[#D4A017] text-[#031725] font-semibold text-sm hover:bg-[#b88912]"
              >
                Submit Review
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
