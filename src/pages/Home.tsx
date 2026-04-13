import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import { CATEGORIES, BRANDS, PRODUCTS } from '../data/mockData';
import { useStore } from '../store/useStore';

export default function Home() {
  const addToCart = useStore((state) => state.addToCart);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Lingerie" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight"
          >
            Luxury Comfort <br />
            <span className="italic font-light">for Every Woman</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 mb-10 font-light max-w-2xl mx-auto"
          >
            Discover premium lingerie, bras, panties, and nightwear designed for comfort, beauty, and confidence.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/shop" 
              className="px-8 py-4 bg-white text-ink hover:bg-primary hover:text-white transition-colors duration-300 uppercase tracking-widest text-sm font-medium w-full sm:w-auto text-center"
            >
              Shop Collection
            </Link>
            <a 
              href="https://wa.me/923122535953" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white text-white hover:bg-white hover:text-ink transition-colors duration-300 uppercase tracking-widest text-sm font-medium w-full sm:w-auto text-center"
            >
              Order on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-ink mb-4">Shop by Category</h2>
          <div className="w-16 h-px bg-highlight mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
          {CATEGORIES.map((category, index) => (
            <Link 
              to={`/shop?category=${category.name}`} 
              key={index}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4]"
            >
              <img 
                src={category.image} 
                alt={category.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-6">
                <span className="text-white font-serif text-xl tracking-wide">{category.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Brands */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-serif text-ink mb-2">Our Premium Brands</h2>
            <div className="w-12 h-px bg-highlight mx-auto"></div>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70">
            {BRANDS.map((brand, index) => (
              <div key={index} className="text-xl md:text-2xl font-serif font-bold tracking-widest text-ink-light hover:text-highlight transition-colors cursor-pointer">
                {brand.name.toUpperCase()}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-ink mb-4">Best Selling</h2>
          <div className="w-16 h-px bg-highlight mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map((product) => (
            <div key={product.id} className="group">
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 bg-gray-100">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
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
                <h3 className="font-serif text-lg text-ink mb-2">{product.name}</h3>
                <p className="text-highlight font-medium">Rs. {product.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link 
            to="/shop" 
            className="inline-block px-8 py-3 border border-ink text-ink hover:bg-ink hover:text-white transition-colors duration-300 uppercase tracking-widest text-sm font-medium"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center space-x-1 mb-6 text-highlight">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} fill="currentColor" />
            ))}
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-ink mb-6">Loved by Women Everywhere</h2>
          <p className="text-lg text-ink-light italic mb-8">
            "The quality and comfort of Moon Undergarments is unmatched. The fabrics feel luxurious and the fit is absolutely perfect. Highly recommended!"
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="text-sm">
              <p className="font-semibold text-ink">5.0 Stars Rating</p>
              <p className="text-gray-500">Based on 66+ Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-ink mb-8">Shop Elegant Lingerie Today</h2>
        <Link 
          to="/shop" 
          className="inline-block px-10 py-4 bg-ink text-white hover:bg-highlight transition-colors duration-300 uppercase tracking-widest text-sm font-medium"
        >
          Explore Collection
        </Link>
      </section>
    </div>
  );
}
