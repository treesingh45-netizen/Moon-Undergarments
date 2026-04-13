import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ShoppingBag, Heart, Eye, Filter, X } from 'lucide-react';
import { PRODUCTS, BRANDS, CATEGORIES } from '../data/mockData';
import { useStore } from '../store/useStore';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<number>(10000);

  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchCategory = selectedCategory ? product.category === selectedCategory : true;
      const matchBrand = selectedBrand ? product.brand === selectedBrand : true;
      const matchPrice = product.price <= priceRange;
      return matchCategory && matchBrand && matchPrice;
    });
  }, [selectedCategory, selectedBrand, priceRange]);

  const isInWishlist = (productId: string) => wishlist.some((item) => item.id === productId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif text-ink mb-4">Shop Collection</h1>
        <div className="w-16 h-px bg-highlight mx-auto mb-6"></div>
        <p className="text-ink-light max-w-2xl mx-auto">
          Discover our curated collection of premium lingerie, designed to make you feel beautiful and comfortable every day.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Mobile Filter Toggle */}
        <div className="md:hidden flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">{filteredProducts.length} Products</span>
          <button 
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 text-ink border border-gray-300 px-4 py-2 rounded-full text-sm"
          >
            <Filter size={16} /> Filters
          </button>
        </div>

        {/* Filters Sidebar */}
        <div className={`
          fixed inset-0 z-50 bg-white p-6 overflow-y-auto transition-transform duration-300 transform
          md:relative md:inset-auto md:z-auto md:bg-transparent md:p-0 md:w-64 md:flex-shrink-0 md:transform-none
          ${isFilterOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <div className="flex justify-between items-center md:hidden mb-6">
            <h2 className="text-xl font-serif">Filters</h2>
            <button onClick={() => setIsFilterOpen(false)}><X size={24} /></button>
          </div>

          <div className="space-y-8">
            {/* Categories */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Categories</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className={`block text-sm ${selectedCategory === null ? 'text-highlight font-medium' : 'text-gray-600 hover:text-ink'}`}
                >
                  All
                </button>
                {CATEGORIES.map((cat) => (
                  <button 
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`block text-sm ${selectedCategory === cat.name ? 'text-highlight font-medium' : 'text-gray-600 hover:text-ink'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Brands</h3>
              <div className="space-y-2">
                <button 
                  onClick={() => setSelectedBrand(null)}
                  className={`block text-sm ${selectedBrand === null ? 'text-highlight font-medium' : 'text-gray-600 hover:text-ink'}`}
                >
                  All Brands
                </button>
                {BRANDS.map((brand) => (
                  <button 
                    key={brand.name}
                    onClick={() => setSelectedBrand(brand.name)}
                    className={`block text-sm ${selectedBrand === brand.name ? 'text-highlight font-medium' : 'text-gray-600 hover:text-ink'}`}
                  >
                    {brand.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Max Price: Rs. {priceRange}</h3>
              <input 
                type="range" 
                min="500" 
                max="10000" 
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-highlight"
              />
            </div>
            
            {(selectedCategory || selectedBrand || priceRange < 10000) && (
              <button 
                onClick={() => {
                  setSelectedCategory(null);
                  setSelectedBrand(null);
                  setPriceRange(10000);
                  setSearchParams({});
                }}
                className="text-sm text-gray-500 underline hover:text-ink"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="hidden md:flex justify-between items-center mb-6">
            <span className="text-sm text-gray-500">{filteredProducts.length} Products</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
              <button 
                onClick={() => {
                  setSelectedCategory(null);
                  setSelectedBrand(null);
                  setPriceRange(10000);
                }}
                className="mt-4 text-highlight underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group">
                  <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-4 bg-gray-100">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Wishlist Button */}
                    <button 
                      onClick={() => toggleWishlist(product)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-ink transition-colors z-10"
                    >
                      <Heart size={18} className={isInWishlist(product.id) ? "fill-highlight text-highlight" : ""} />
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
          )}
        </div>
      </div>
    </div>
  );
}
