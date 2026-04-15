import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2560',
    title: 'Desert Dunes at Sunset',
    subtitle: 'Luxury Experience in the heart of the golden Arabian sands.',
  },
  {
    image: 'https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&q=80&w=2560',
    title: 'Night Desert Camp Lights',
    subtitle: 'Experience the magic of traditional Bedouin hospitality under the stars.',
  },
  {
    image: 'https://images.unsplash.com/photo-1542351567-cd7b06173461?auto=format&fit=crop&q=80&w=2560',
    title: 'Quad Biking Action',
    subtitle: 'Unleash your inner adventurer with high-speed dune exploration.',
  },
  {
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=2560',
    title: 'Dubai Night Skyline',
    subtitle: 'Witness the architectural marvels of the world\'s most vibrant city.',
  },
  {
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&q=80&w=2560',
    title: 'Camel Caravan Journey',
    subtitle: 'A timeless journey across the rolling dunes of the desert.',
  },
];

export default function HeroSlider() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        navigation
        pagination={{ clickable: true }}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            {({ isActive }) => (
              <div className="relative h-full w-full overflow-hidden">
                {/* Image with zoom effect */}
                <motion.div
                  initial={{ scale: 1 }}
                  animate={{ scale: isActive ? 1.1 : 1 }}
                  transition={{ duration: 6, ease: "linear" }}
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                />
                
                {/* Dark gradient overlay for text visibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/90" />

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center text-center px-6">
                  <div className="max-w-5xl">
                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      animate={isActive ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="text-amber-500 font-bold uppercase tracking-[0.4em] text-sm block mb-6"
                    >
                      Luxury Experience
                    </motion.span>
                    <motion.h1
                      initial={{ opacity: 0, y: 30 }}
                      animate={isActive ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="text-5xl md:text-9xl font-bold text-white mb-8 tracking-tighter leading-none"
                    >
                      {slide.title}
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={isActive ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.8, delay: 0.6 }}
                      className="text-lg md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
                    >
                      {slide.subtitle}
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isActive ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.5, delay: 0.8 }}
                    >
                      <Link
                        to="/tours"
                        className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-12 py-5 rounded-full text-lg font-bold uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(217,119,6,0.4)] hover:shadow-[0_0_35px_rgba(217,119,6,0.7)] hover:gap-4 group"
                      >
                        Explore Tours <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
