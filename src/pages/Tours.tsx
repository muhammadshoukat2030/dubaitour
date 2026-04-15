import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import TourCard from '../components/TourCard';
import { tours, categories } from '../data';
import { cn } from '../lib/utils';

export default function Tours() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category');
  const [filteredTours, setFilteredTours] = useState(tours);

  useEffect(() => {
    if (categoryFilter) {
      setFilteredTours(tours.filter(t => t.category.toLowerCase().replace(' ', '-') === categoryFilter));
    } else {
      setFilteredTours(tours);
    }
  }, [categoryFilter]);

  return (
    <div className="pt-32 pb-24 px-6 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-6"
          >
            Our Tours
          </motion.h1>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            Explore our wide range of premium tours and experiences across Dubai and Abu Dhabi.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <button
            onClick={() => setSearchParams({})}
            className={cn(
              'px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all border',
              !categoryFilter 
                ? 'bg-amber-600 border-amber-600 text-white' 
                : 'bg-transparent border-white/10 text-white/60 hover:border-white/30'
            )}
          >
            All Tours
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSearchParams({ category: cat.slug })}
              className={cn(
                'px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all border',
                categoryFilter === cat.slug 
                  ? 'bg-amber-600 border-amber-600 text-white' 
                  : 'bg-transparent border-white/10 text-white/60 hover:border-white/30'
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredTours.map((tour) => (
              <motion.div
                key={tour.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <TourCard tour={tour} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredTours.length === 0 && (
          <div className="text-center py-20">
            <p className="text-neutral-500 text-xl">No tours found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
