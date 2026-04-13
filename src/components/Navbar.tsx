import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../store/useStore';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cart = useStore((state) => state.cart);
  const wishlist = useStore((state) => state.wishlist);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-ink hover:text-highlight transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center md:justify-start flex-1 md:flex-none">
            <Link to="/" className="font-serif text-2xl md:text-3xl font-semibold tracking-wider text-ink">
              MOON<span className="text-highlight">.</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center flex-1 space-x-8">
            <Link to="/" className="text-sm font-medium text-ink hover:text-highlight transition-colors uppercase tracking-widest">Home</Link>
            <Link to="/shop" className="text-sm font-medium text-ink hover:text-highlight transition-colors uppercase tracking-widest">Shop</Link>
            <Link to="/brands" className="text-sm font-medium text-ink hover:text-highlight transition-colors uppercase tracking-widest">Brands</Link>
            <Link to="/about" className="text-sm font-medium text-ink hover:text-highlight transition-colors uppercase tracking-widest">About</Link>
            <Link to="/contact" className="text-sm font-medium text-ink hover:text-highlight transition-colors uppercase tracking-widest">Contact</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4 md:space-x-6">
            <button className="text-ink hover:text-highlight transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <Link to="/wishlist" className="text-ink hover:text-highlight transition-colors relative">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-ink text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="text-ink hover:text-highlight transition-colors relative">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-highlight text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-primary/20">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-ink hover:bg-accent hover:text-highlight uppercase tracking-wider">Home</Link>
            <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-ink hover:bg-accent hover:text-highlight uppercase tracking-wider">Shop</Link>
            <Link to="/brands" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-ink hover:bg-accent hover:text-highlight uppercase tracking-wider">Brands</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-ink hover:bg-accent hover:text-highlight uppercase tracking-wider">About</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 text-base font-medium text-ink hover:bg-accent hover:text-highlight uppercase tracking-wider">Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
