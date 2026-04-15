import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Clock, Check, X, MapPin, Calendar, Users, ArrowLeft } from 'lucide-react';
import { tours } from '../data';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function TourDetails() {
  const { id } = useParams();
  const tour = tours.find(t => t.id === id);

  if (!tour) {
    return (
      <div className="pt-32 pb-24 px-6 text-center">
        <h1 className="text-4xl text-white font-bold mb-8">Tour Not Found</h1>
        <Link to="/tours" className="text-amber-500 font-bold uppercase tracking-widest">Back to Tours</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 bg-black">
      {/* Gallery Slider */}
      <section className="h-[60vh] md:h-[80vh] w-full relative">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          className="h-full w-full"
        >
          {tour.gallery.map((img, i) => (
            <SwiperSlide key={i}>
              <img src={img} alt={tour.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </SwiperSlide>
          ))}
        </Swiper>
        <Link 
          to="/tours" 
          className="absolute top-8 left-8 z-10 bg-black/50 backdrop-blur-md text-white p-3 rounded-full hover:bg-amber-600 transition-all"
        >
          <ArrowLeft size={24} />
        </Link>
      </section>

      <div className="max-w-7xl mx-auto px-6 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          <div>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="bg-amber-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                {tour.category}
              </span>
              <div className="flex items-center gap-1 text-amber-500">
                <Star size={18} className="fill-amber-500" />
                <span className="text-white font-bold">{tour.rating}</span>
                <span className="text-neutral-500">({tour.reviews} reviews)</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-8 leading-tight">
              {tour.title}
            </h1>
            <p className="text-xl text-neutral-400 leading-relaxed font-light">
              {tour.description}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-neutral-900 border border-white/5">
            <div className="space-y-1">
              <p className="text-neutral-500 text-xs uppercase tracking-widest font-bold">Duration</p>
              <div className="flex items-center gap-2 text-white">
                <Clock size={18} className="text-amber-500" />
                <span className="font-bold">{tour.duration}</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-neutral-500 text-xs uppercase tracking-widest font-bold">Tour Type</p>
              <div className="flex items-center gap-2 text-white">
                <Users size={18} className="text-amber-500" />
                <span className="font-bold">Group / Private</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-neutral-500 text-xs uppercase tracking-widest font-bold">Location</p>
              <div className="flex items-center gap-2 text-white">
                <MapPin size={18} className="text-amber-500" />
                <span className="font-bold">Dubai, UAE</span>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-neutral-500 text-xs uppercase tracking-widest font-bold">Availability</p>
              <div className="flex items-center gap-2 text-white">
                <Calendar size={18} className="text-amber-500" />
                <span className="font-bold">Daily</span>
              </div>
            </div>
          </div>

          {/* Included / Not Included */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">What's Included</h3>
              <ul className="space-y-4">
                {tour.included.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-neutral-400">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <Check size={14} className="text-green-500" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Not Included</h3>
              <ul className="space-y-4">
                {tour.notIncluded.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-neutral-400">
                    <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                      <X size={14} className="text-red-500" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sidebar / Booking */}
        <div className="lg:col-span-1">
          <div className="sticky top-32 p-10 rounded-[2.5rem] bg-neutral-900 border border-white/5 shadow-2xl">
            <div className="mb-8">
              <p className="text-neutral-500 text-sm font-bold uppercase tracking-widest mb-2">Price per person</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white">${tour.price}</span>
                <span className="text-neutral-500">USD</span>
              </div>
            </div>

            <div className="space-y-4 mb-10">
              <div className="p-4 rounded-2xl bg-black/50 border border-white/5 space-y-1">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Select Date</label>
                <input type="date" className="w-full bg-transparent text-white outline-none" />
              </div>
              <div className="p-4 rounded-2xl bg-black/50 border border-white/5 space-y-1">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Guests</label>
                <select className="w-full bg-transparent text-white outline-none">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                    <option key={n} value={n} className="bg-neutral-900">{n} Person{n > 1 ? 's' : ''}</option>
                  ))}
                </select>
              </div>
            </div>

            <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-5 rounded-2xl font-bold uppercase tracking-widest transition-all mb-6">
              Book This Tour
            </button>
            
            <p className="text-center text-neutral-500 text-xs">
              No hidden fees. Instant confirmation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
