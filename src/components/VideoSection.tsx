import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function VideoSection() {
  return (
    <section className="relative h-[70vh] w-full overflow-hidden flex items-center justify-center">
      {/* Background Video Placeholder (using an image for now, but structured for video) */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&q=80&w=1920"
          alt="Desert Video Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 rounded-full bg-amber-600 flex items-center justify-center mx-auto mb-10 cursor-pointer hover:scale-110 transition-transform group"
        >
          <Play size={32} className="text-white fill-white group-hover:scale-110 transition-transform" />
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-7xl font-bold text-white tracking-tighter mb-6"
        >
          Experience The Magic
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-white/70 max-w-2xl mx-auto font-light"
        >
          Take a glimpse into the unforgettable adventures that await you in the heart of the Arabian desert.
        </motion.p>
      </div>
    </section>
  );
}
