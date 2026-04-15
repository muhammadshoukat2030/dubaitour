import { motion } from 'motion/react';
import { Shield, Clock, Users, MapPin } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Safe & Secure',
    description: 'Your safety is our top priority. We follow strict safety protocols for all our tours.',
  },
  {
    icon: Clock,
    title: 'Punctual Service',
    description: 'We value your time. Our tours are always on schedule with professional guides.',
  },
  {
    icon: Users,
    title: 'Expert Guides',
    description: 'Our experienced guides provide deep insights into the culture and history of UAE.',
  },
  {
    icon: MapPin,
    title: 'Best Locations',
    description: 'We take you to the most iconic and hidden gems of Dubai and Abu Dhabi.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-amber-500 font-bold uppercase tracking-[0.3em] text-sm block mb-4"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white tracking-tighter"
          >
            Premium Travel Experiences
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-[2.5rem] bg-neutral-900 border border-white/5 hover:border-amber-500/30 transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-amber-600/10 flex items-center justify-center mb-8 group-hover:bg-amber-600 transition-colors">
                <feature.icon size={32} className="text-amber-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-neutral-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
