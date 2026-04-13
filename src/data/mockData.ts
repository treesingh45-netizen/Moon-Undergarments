import { Product } from '../store/useStore';

export const BRANDS = [
  {
    name: 'Galaxy',
    description: 'Everyday comfort meets elegant design. Galaxy provides premium quality basics that feel like a second skin.',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Vanity',
    description: 'Luxurious lace and intricate details for when you want to feel your most confident and beautiful.',
    image: 'https://images.unsplash.com/photo-1518049362265-e5b450092f0e?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'IFG',
    description: 'Classic silhouettes and supportive structures designed for all-day wear and perfect fit.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Expico',
    description: 'Modern, seamless designs that disappear under clothing while providing ultimate support.',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Bebelle',
    description: 'Soft, breathable sleepwear and nighties that make bedtime the best part of your day.',
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?auto=format&fit=crop&q=80&w=800',
  },
];

export const CATEGORIES = [
  { name: 'Bras', image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800' },
  { name: 'Panties', image: 'https://images.unsplash.com/photo-1518049362265-e5b450092f0e?auto=format&fit=crop&q=80&w=800' },
  { name: 'Nighties', image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?auto=format&fit=crop&q=80&w=800' },
  { name: 'Lingerie Sets', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800' },
  { name: 'Sleepwear', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Silk Essence Lace Bra',
    brand: 'Vanity',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800',
    category: 'Bras',
    description: 'A luxurious lace bra offering both comfort and elegance. Features delicate floral lace and soft padding.',
    sizes: ['32B', '34B', '34C', '36B', '36C', '38C'],
    colors: ['Soft Pink', 'Black', 'Cream'],
  },
  {
    id: '2',
    name: 'Everyday Comfort Panty',
    brand: 'Galaxy',
    price: 850,
    image: 'https://images.unsplash.com/photo-1518049362265-e5b450092f0e?auto=format&fit=crop&q=80&w=800',
    category: 'Panties',
    description: 'Seamless microfiber panty that stays invisible under clothing. Breathable and soft.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Nude', 'Black', 'White'],
  },
  {
    id: '3',
    name: 'Midnight Satin Nightie',
    brand: 'Bebelle',
    price: 4200,
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?auto=format&fit=crop&q=80&w=800',
    category: 'Nighties',
    description: 'Elegant satin nightie with lace trim. Perfect for a luxurious night in.',
    sizes: ['S', 'M', 'L'],
    colors: ['Rose Gold', 'Navy', 'Burgundy'],
  },
  {
    id: '4',
    name: 'Classic Support Bra',
    brand: 'IFG',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=800',
    category: 'Bras',
    description: 'Full coverage support bra designed for all-day comfort without compromising on style.',
    sizes: ['34C', '36C', '38C', '38D', '40D'],
    colors: ['White', 'Skin', 'Black'],
  },
  {
    id: '5',
    name: 'Seamless Lounge Set',
    brand: 'Expico',
    price: 5500,
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800',
    category: 'Sleepwear',
    description: 'Ultra-soft ribbed lounge set including a comfortable top and relaxed pants.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Soft Pink', 'Grey'],
  },
  {
    id: '6',
    name: 'Romantic Lace Set',
    brand: 'Vanity',
    price: 6800,
    image: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&q=80&w=800',
    category: 'Lingerie Sets',
    description: 'Matching lace bra and panty set with intricate detailing and premium finish.',
    sizes: ['32B/S', '34B/M', '36C/L'],
    colors: ['Red', 'Black'],
  },
];
