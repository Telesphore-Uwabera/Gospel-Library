import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Youtube, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-gold-500 p-1.5 rounded-lg">
                <BookOpen size={22} className="text-primary-900" />
              </div>
              <div>
                <span className="font-serif font-bold text-white text-lg leading-none block">Gospel</span>
                <span className="text-gold-400 text-xs font-medium tracking-widest uppercase leading-none">Library</span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Your trusted source for quality Christian digital books. Empowering faith through literature across Rwanda and beyond.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-primary-700 hover:bg-gold-500 hover:text-primary-900 text-gray-400 flex items-center justify-center transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/books', label: 'Browse Books' },
                { to: '/categories', label: 'Categories' },
                { to: '/books?filter=new', label: 'New Releases' },
                { to: '/books?filter=bestseller', label: 'Best Sellers' },
                { to: '/books?filter=featured', label: 'Featured' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm hover:text-gold-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Account</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/login', label: 'Sign In' },
                { to: '/register', label: 'Create Account' },
                { to: '/library', label: 'My Library' },
                { to: '/orders', label: 'Order History' },
                { to: '/cart', label: 'Shopping Cart' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm hover:text-gold-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={15} className="text-gold-400 mt-0.5 flex-shrink-0" />
                <span>KG 7 Ave, Kigali, Rwanda</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={15} className="text-gold-400 flex-shrink-0" />
                <a href="tel:+250788000000" className="hover:text-gold-400 transition-colors">+250 788 000 000</a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={15} className="text-gold-400 flex-shrink-0" />
                <a href="mailto:info@gospellibrary.rw" className="hover:text-gold-400 transition-colors">info@gospellibrary.rw</a>
              </li>
            </ul>

            <div className="mt-6">
              <h5 className="text-white text-sm font-semibold mb-2">We Accept</h5>
              <div className="flex flex-wrap gap-2">
                {['MTN MoMo', 'Airtel Money', 'Visa', 'PayPal'].map((p) => (
                  <span key={p} className="bg-primary-700 text-xs px-2 py-1 rounded text-gray-300">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Gospel Library. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold-400 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
