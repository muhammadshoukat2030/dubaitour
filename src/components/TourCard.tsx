import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, Clock, ArrowRight } from 'lucide-react';
import { Tour } from '../types';

interface TourCardProps {
  tour: Tour;
  key?: string | number;
}

export default function TourCard({ tour }: TourCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-neutral-900 rounded-[2rem] overflow-hidden border border-white/5 hover:border-amber-500/50 transition-all duration-500 shadow-2xl hover:shadow-[0_0_30px_rgba(217,119,6,0.15)]"
    >
      <Link to={`/tours/${tour.id}`} className="relative block aspect-[4/3] overflow-hidden">
        <img
          src={tour.image}
          alt={tour.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 bg-amber-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
          {tour.category}
        </div>
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-4 py-1 rounded-full text-sm font-bold">
          ${tour.price}
        </div>
      </Link>

      <div className="p-8">
        <div className="flex items-center gap-4 mb-4 text-neutral-400 text-sm">
          <div className="flex items-center gap-1">
            <Star size={16} className="text-amber-500 fill-amber-500" />
            <span className="text-white font-medium">{tour.rating}</span>
            <span>({tour.reviews})</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{tour.duration}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-4 line-clamp-1 group-hover:text-amber-500 transition-colors">
          {tour.title}
        </h3>
        
        <p className="text-neutral-400 text-sm line-clamp-2 mb-8 leading-relaxed">
          {tour.description}
        </p>

        <Link
          to={`/tours/${tour.id}`}
          className="flex items-center justify-between w-full py-4 border-t border-white/5 group/btn"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-white group-hover/btn:text-amber-500 transition-colors">
            View Details
          </span>
          <ArrowRight size={20} className="text-amber-500 transition-transform group-hover/btn:translate-x-2" />
        </Link>
      </div>
    </motion.div>
  );
}
