import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, MessageCircle, ChevronRight, Check } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { useStore } from '../store/useStore';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === id);
  
  const [selectedSize, setSelectedSize] = useState<string>(product?.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState<string>(product?.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);

  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-serif mb-4">Product not found</h2>
        <Link to="/shop" className="text-highlight underline">Return to Shop</Link>
      </div>
    );
  }

  const isInWishlist = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  const message = `Hi, I'm interested in buying ${product.name} (Rs. ${product.price}). Size: ${selectedSize}, Color: ${selectedColor}.`;
  const whatsappUrl = `https://wa.me/923122535953?text=${encodeURIComponent(message)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-ink">Home</Link>
        <ChevronRight size={14} className="mx-2" />
        <Link to="/shop" className="hover:text-ink">Shop</Link>
        <ChevronRight size={14} className="mx-2" />
        <Link to={`/shop?category=${product.category}`} className="hover:text-ink">{product.category}</Link>
        <ChevronRight size={14} className="mx-2" />
        <span className="text-ink">{product.name}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Product Image */}
        <div className="md:w-1/2">
          <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-gray-100">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            <button 
              onClick={() => toggleWishlist(product)}
              className="absolute top-4 right-4 p-3 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors z-10"
            >
              <Heart size={20} className={isInWishlist ? "fill-highlight text-highlight" : "text-ink"} />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="md:w-1/2 flex flex-col">
          <p className="text-sm text-gray-500 uppercase tracking-widest mb-2">{product.brand}</p>
          <h1 className="text-3xl md:text-4xl font-serif text-ink mb-4">{product.name}</h1>
          <p className="text-2xl text-highlight font-medium mb-6">Rs. {product.price.toLocaleString()}</p>
          
          <div className="prose prose-sm text-gray-600 mb-8">
            <p>{product.description}</p>
          </div>

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium uppercase tracking-wider">Size</span>
                <button className="text-xs text-gray-500 underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-md text-sm transition-colors ${
                      selectedSize === size 
                        ? 'border-ink bg-ink text-white' 
                        : 'border-gray-300 text-ink hover:border-ink'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-8">
              <span className="text-sm font-medium uppercase tracking-wider block mb-3">Color: <span className="text-gray-500 font-normal">{selectedColor}</span></span>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border rounded-md text-sm transition-colors flex items-center gap-2 ${
                      selectedColor === color 
                        ? 'border-ink bg-gray-50' 
                        : 'border-gray-300 text-ink hover:border-ink'
                    }`}
                  >
                    {selectedColor === color && <Check size={14} />}
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-8 flex items-center gap-4">
            <span className="text-sm font-medium uppercase tracking-wider">Quantity</span>
            <div className="flex items-center border border-gray-300 rounded-md">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-gray-500 hover:text-ink"
              >-</button>
              <span className="w-8 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-gray-500 hover:text-ink"
              >+</button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-4 mt-auto">
            <div className="flex gap-4">
              <button 
                onClick={handleAddToCart}
                className="flex-1 py-4 border border-ink text-ink hover:bg-ink hover:text-white transition-colors uppercase tracking-widest text-sm font-medium flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} /> Add to Cart
              </button>
              <button 
                onClick={handleBuyNow}
                className="flex-1 py-4 bg-ink text-white hover:bg-highlight transition-colors uppercase tracking-widest text-sm font-medium"
              >
                Buy Now
              </button>
            </div>
            
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-[#25D366] text-white hover:bg-[#128C7E] transition-colors uppercase tracking-widest text-sm font-medium flex items-center justify-center gap-2 rounded-md"
            >
              <MessageCircle size={20} /> Order via WhatsApp
            </a>
          </div>
          
          {/* Features */}
          <div className="mt-10 border-t border-gray-200 pt-6 grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Check size={16} className="text-highlight" /> Premium Quality
            </div>
            <div className="flex items-center gap-2">
              <Check size={16} className="text-highlight" /> Secure Checkout
            </div>
            <div className="flex items-center gap-2">
              <Check size={16} className="text-highlight" /> Fast Delivery
            </div>
            <div className="flex items-center gap-2">
              <Check size={16} className="text-highlight" /> Easy Returns
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
