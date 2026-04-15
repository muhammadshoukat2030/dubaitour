import { motion } from 'motion/react';
import { Award, Target, Eye } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-black text-white">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&q=80&w=1920"
            alt="About Hero"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter mb-6"
          >
            Our Story
          </motion.h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto font-light">
            Crafting unforgettable Arabian adventures since 2010.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <span className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm block">Established 2010</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">
              Leading the Way in Premium Tourism
            </h2>
            <p className="text-lg text-neutral-400 leading-relaxed">
              Gulf Dunes Tourism was founded with a single mission: to provide visitors with an authentic, high-quality glimpse into the heart of the UAE. From the rolling red dunes of the desert to the gleaming skyscrapers of Dubai, we pride ourselves on delivering excellence at every turn.
            </p>
            <p className="text-lg text-neutral-400 leading-relaxed">
              Our team of professional guides, expert drivers, and dedicated support staff work tirelessly to ensure that every moment of your journey is safe, comfortable, and truly magical.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200"
                alt="Dubai City"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-amber-600 p-12 rounded-[2.5rem] hidden md:block">
              <p className="text-5xl font-bold mb-2">14+</p>
              <p className="text-sm font-bold uppercase tracking-widest opacity-80">Years Experience</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-neutral-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Target, title: 'Our Mission', text: 'To redefine luxury travel in the UAE by combining traditional hospitality with modern excellence.' },
            { icon: Eye, title: 'Our Vision', text: 'To be the most trusted and innovative tourism partner in the Middle East, creating global connections.' },
            { icon: Award, title: 'Our Quality', text: 'We never compromise on safety or service. Every tour is a testament to our commitment to quality.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-12 rounded-[3rem] bg-neutral-900 border border-white/5 text-center space-y-6"
            >
              <div className="w-20 h-20 rounded-3xl bg-amber-600/10 flex items-center justify-center mx-auto">
                <item.icon size={40} className="text-amber-500" />
              </div>
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="text-neutral-400 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
