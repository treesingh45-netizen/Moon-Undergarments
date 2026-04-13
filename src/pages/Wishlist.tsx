import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Wishlist() {
  const wishlist = useStore((state) => state.wishlist);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const addToCart = useStore((state) => state.addToCart);

  if (wishlist.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <Heart size={40} />
        </div>
        <h1 className="text-3xl font-serif text-ink mb-4">Your Wishlist is Empty</h1>
        <p className="text-gray-600 mb-8">Save items you love to your wishlist to review them later.</p>
        <Link 
          to="/shop" 
          className="inline-block px-8 py-4 bg-ink text-white hover:bg-highlight transition-colors uppercase tracking-widest text-sm font-medium rounded-md"
        >
          Discover Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif text-ink mb-4">My Wishlist</h1>
        <div className="w-16 h-px bg-highlight mx-auto mb-6"></div>
        <p className="text-ink-light max-w-2xl mx-auto">
          {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {wishlist.map((product) => (
          <div key={product.id} className="group relative">
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 bg-gray-100">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Remove Button */}
              <button 
                onClick={() => toggleWishlist(product)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-red-500 transition-colors z-10"
                title="Remove from Wishlist"
              >
                <Trash2 size={18} />
              </button>
              
              {/* Hover Actions */}
              <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center gap-2 bg-gradient-to-t from-black/50 to-transparent">
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-white text-ink p-3 rounded-full hover:bg-highlight hover:text-white transition-colors shadow-lg"
                  title="Add to Cart"
                >
                  <ShoppingBag size={20} />
                </button>
                <Link 
                  to={`/product/${product.id}`}
                  className="bg-white text-ink p-3 rounded-full hover:bg-highlight hover:text-white transition-colors shadow-lg"
                  title="Quick View"
                >
                  <Eye size={20} />
                </Link>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{product.brand}</p>
              <Link to={`/product/${product.id}`}>
                <h3 className="font-serif text-lg text-ink mb-2 hover:text-highlight transition-colors">{product.name}</h3>
              </Link>
              <p className="text-highlight font-medium">Rs. {product.price.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
