import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="font-serif text-3xl font-semibold tracking-wider text-white mb-6 block">
              MOON<span className="text-highlight">.</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Luxury Comfort for Every Woman. Discover premium lingerie, bras, panties, and nightwear designed for comfort, beauty, and confidence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-highlight transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-highlight transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-highlight transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6 tracking-wide">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-highlight transition-colors text-sm uppercase tracking-wider">Home</Link></li>
              <li><Link to="/shop" className="text-gray-400 hover:text-highlight transition-colors text-sm uppercase tracking-wider">Shop</Link></li>
              <li><Link to="/brands" className="text-gray-400 hover:text-highlight transition-colors text-sm uppercase tracking-wider">Brands</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-highlight transition-colors text-sm uppercase tracking-wider">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-highlight transition-colors text-sm uppercase tracking-wider">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6 tracking-wide">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start">
                <span className="block">First Floor, Khursheed Market, Shop#117, Barkat-e-Hyderi North Nazimabad Town, Karachi, 74700, Pakistan</span>
              </li>
              <li>
                <a href="tel:03122535953" className="hover:text-highlight transition-colors">03122535953</a>
              </li>
              <li>
                <a href="mailto:MoonUndergarments@gmail.com" className="hover:text-highlight transition-colors">MoonUndergarments@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6 tracking-wide">Opening Hours</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex justify-between">
                <span>Monday - Saturday</span>
                <span>11:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs tracking-wider mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} MOON UNDERGARMENTS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-4 text-xs text-gray-500 tracking-wider">
            <Link to="#" className="hover:text-highlight transition-colors">PRIVACY POLICY</Link>
            <Link to="#" className="hover:text-highlight transition-colors">TERMS OF SERVICE</Link>
          </div>
        </div>
      </div>
      
      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/923122535953" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50 flex items-center justify-center"
      >
        <MessageCircle size={28} />
      </a>
    </footer>
  );
}
