import { motion } from 'motion/react';
import HeroSlider from '../components/HeroSlider';
import CategoryCard from '../components/CategoryCard';
import TourCard from '../components/TourCard';
import WhyChooseUs from '../components/WhyChooseUs';
import VideoSection from '../components/VideoSection';
import Testimonials from '../components/Testimonials';
import { categories, tours } from '../data';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-black">
      <HeroSlider />

      {/* Categories Section */}
      <section className="py-24 px-6 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm block mb-4"
              >
                Luxury Experience
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-bold text-white tracking-tighter"
              >
                Choose Your Adventure
              </motion.h2>
            </div>
            <Link to="/tours" className="text-amber-500 font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all">
              View All Tours <ChevronRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm block mb-4"
            >
              Luxury Experience
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold text-white tracking-tighter"
            >
              Premium Desert Safaris
            </motion.h2>
            <p className="text-neutral-500 mt-6 max-w-2xl mx-auto text-lg">
              Our signature collection of desert adventures, curated for those who seek the perfect blend of thrill and luxury.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {tours
              .filter(t => t.category === 'Desert Safari')
              .slice(0, 6)
              .map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link
              to="/tours?category=desert-safari"
              className="inline-flex items-center gap-2 bg-transparent border border-amber-600 text-amber-500 hover:bg-amber-600 hover:text-white px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-all"
            >
              View All Desert Safaris <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <VideoSection />
      <WhyChooseUs />
      <Testimonials />

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544654803-b69110bb8154?auto=format&fit=crop&q=80&w=1920"
            alt="CTA Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-bold text-white tracking-tighter mb-10"
          >
            Ready to Start Your Journey?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/70 mb-12 font-light"
          >
            Book your dream tour today and create memories that will last a lifetime.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/contact"
              className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-12 py-5 rounded-full text-xl font-bold uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(217,119,6,0.5)] hover:shadow-[0_0_40px_rgba(217,119,6,0.8)] animate-pulse-slow"
            >
              Book Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
