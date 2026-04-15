import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="text-2xl font-bold tracking-tighter">
            GULF<span className="text-amber-500">DUNES</span>
          </Link>
          <p className="text-neutral-400 leading-relaxed">
            Discover the magic of the Arabian desert and the modern wonders of Dubai with our premium tours and experiences.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-neutral-400">
            {['Home', 'Tours', 'About Us', 'Contact', 'Privacy Policy'].map((link) => (
              <li key={link}>
                <Link to="#" className="hover:text-amber-500 transition-colors">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Tours */}
        <div>
          <h4 className="text-lg font-bold mb-6">Our Tours</h4>
          <ul className="space-y-4 text-neutral-400">
            {['Desert Safari', 'City Tours', 'Night Tours', 'Quad Biking', 'Overnight Safari'].map((tour) => (
              <li key={tour}>
                <Link to="#" className="hover:text-amber-500 transition-colors">
                  {tour}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-neutral-400">
            <li className="flex items-start gap-3">
              <MapPin size={20} className="text-amber-500 shrink-0" />
              <span>Sheikh Zayed Road, Dubai, UAE</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={20} className="text-amber-500 shrink-0" />
              <a href="tel:03358004900" className="hover:text-amber-500 transition-colors">03358004900</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={20} className="text-amber-500 shrink-0" />
              <a href="mailto:muhammadshoukat2030@gmail.com" className="hover:text-amber-500 transition-colors break-all">muhammadshoukat2030@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-neutral-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Gulf Dunes Tourism. All rights reserved.</p>
      </div>
    </footer>
  );
}
