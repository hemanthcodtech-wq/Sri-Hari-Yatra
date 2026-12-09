import { useState } from 'react';
import { MapPin, Calendar, Clock, Users, Car, MessageCircle } from 'lucide-react';
import { fleetData } from '../../data/fleetData';
import { whatsappBooking } from '../../data/siteData';

const tabs = ['Local Trip', 'Outstation Trip', 'Airport Transfer', 'Tour Package'];

export default function QuickBookingWidget() {
  const [tripType, setTripType] = useState('Local Trip');
  const [form, setForm] = useState({
    pickup: '',
    drop: '',
    date: '',
    time: '',
    returnDate: '',
    passengers: '4',
    vehicle: 'Maruti Suzuki Dzire',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hello Sri Hari Yatra Tours & Travels, I would like a quote:\n- Trip Type: ${tripType}\n- Pickup: ${form.pickup}\n- Drop: ${form.drop}\n- Date: ${form.date}${form.time ? ` ${form.time}` : ''}${form.returnDate ? `\n- Return Date: ${form.returnDate}` : ''}\n- Passengers: ${form.passengers}\n- Vehicle: ${form.vehicle}`;
    window.open(whatsappBooking(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 md:-mt-16">
      <div className="bg-white rounded-2xl shadow-2xl border border-[#D4A017]/25 overflow-hidden">
        {/* Tabs */}
        <div className="flex overflow-x-auto bg-[#06283D] text-white border-b border-[#D4A017]/30">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setTripType(tab)}
              className={`px-5 py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                tripType === tab
                  ? 'bg-[#D4A017] text-[#031725]'
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#102A3A] mb-1.5">
              Pickup Location
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#D4A017] absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="e.g. Tirupati Railway Station"
                value={form.pickup}
                onChange={(e) => setForm({ ...form, pickup: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D4A017]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#102A3A] mb-1.5">
              Drop Location
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#377B9F] absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="e.g. Tirumala / Srikalahasti"
                value={form.drop}
                onChange={(e) => setForm({ ...form, drop: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D4A017]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#102A3A] mb-1.5">
              Pickup Date
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-[#D4A017] absolute left-3 top-3" />
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D4A017]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#102A3A] mb-1.5">
              Pickup Time
            </label>
            <div className="relative">
              <Clock className="w-4 h-4 text-[#D4A017] absolute left-3 top-3" />
              <input
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D4A017]"
              />
            </div>
          </div>

          {tripType === 'Outstation Trip' && (
            <div>
              <label className="block text-xs font-semibold text-[#102A3A] mb-1.5">
                Return Date
              </label>
              <input
                type="date"
                value={form.returnDate}
                onChange={(e) => setForm({ ...form, returnDate: e.target.value })}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D4A017]"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#102A3A] mb-1.5">
              Passengers
            </label>
            <div className="relative">
              <Users className="w-4 h-4 text-[#D4A017] absolute left-3 top-3" />
              <input
                type="number"
                min="1"
                max="30"
                value={form.passengers}
                onChange={(e) => setForm({ ...form, passengers: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#D4A017]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#102A3A] mb-1.5">
              Vehicle Type
            </label>
            <div className="relative">
              <Car className="w-4 h-4 text-[#D4A017] absolute left-3 top-3" />
              <select
                value={form.vehicle}
                onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#D4A017]"
              >
                {fleetData.map((v) => (
                  <option key={v.slug} value={v.name}>
                    {v.name} ({v.category})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-end lg:col-span-2">
            <button
              type="submit"
              className="w-full py-2.5 px-6 rounded-lg bg-[#06283D] hover:bg-[#031725] text-[#F3D477] font-semibold text-sm transition-colors border border-[#D4A017]/40 cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              Get Quote via WhatsApp →
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
