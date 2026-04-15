import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-black text-white pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter mb-6"
          >
            Get In Touch
          </motion.h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto font-light">
            Have questions? We're here to help you plan your perfect Arabian adventure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold tracking-tight">Contact Information</h2>
              <p className="text-neutral-400 text-lg leading-relaxed">
                Reach out to us via any of the following channels. Our team is available 24/7 to assist you with bookings and inquiries.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Phone, title: 'Phone', value: '03358004900', sub: 'Available 24/7', href: 'tel:03358004900' },
                { icon: Mail, title: 'Email', value: 'muhammadshoukat2030@gmail.com', sub: 'Response within 2 hours', href: 'mailto:muhammadshoukat2030@gmail.com' },
                { icon: MapPin, title: 'Office', value: 'Sheikh Zayed Road, Dubai, UAE', sub: 'Visit us anytime', href: '#' },
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-6 p-8 rounded-3xl bg-neutral-900 border border-white/5 hover:border-amber-500/30 transition-all"
                >
                  <div className="w-14 h-14 rounded-2xl bg-amber-600/10 flex items-center justify-center shrink-0">
                    <item.icon size={28} className="text-amber-500" />
                  </div>
                  <div>
                    <p className="text-neutral-500 text-xs font-bold uppercase tracking-widest mb-1">{item.title}</p>
                    <p className="text-xl font-bold text-white mb-1 break-all">{item.value}</p>
                    <p className="text-neutral-500 text-sm">{item.sub}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-12 rounded-[3rem] bg-neutral-900 border border-white/5 shadow-2xl"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Subject</label>
                <select className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-amber-500 transition-colors appearance-none">
                  <option className="bg-neutral-900">General Inquiry</option>
                  <option className="bg-neutral-900">Booking Request</option>
                  <option className="bg-neutral-900">Custom Tour</option>
                  <option className="bg-neutral-900">Feedback</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Message</label>
                <textarea
                  placeholder="How can we help you?"
                  rows={6}
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-amber-500 transition-colors resize-none"
                />
              </div>

              <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-5 rounded-2xl font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-3">
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-32 h-[500px] rounded-[3rem] overflow-hidden border border-white/5 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115511.0162590656!2d55.1314781!3d25.136939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai!5e0!3m2!1sen!2sae!4v1713180000000!5m2!1sen!2sae"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
