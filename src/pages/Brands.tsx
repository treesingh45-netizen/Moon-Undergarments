import { Link } from 'react-router-dom';
import { BRANDS } from '../data/mockData';

export default function Brands() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-ink mb-4">Our Brands</h1>
        <div className="w-16 h-px bg-highlight mx-auto mb-6"></div>
        <p className="text-ink-light max-w-2xl mx-auto text-lg">
          We partner with the finest lingerie brands to bring you unparalleled comfort, exceptional quality, and exquisite designs.
        </p>
      </div>

      <div className="space-y-24">
        {BRANDS.map((brand, index) => (
          <div key={brand.name} className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className="md:w-1/2">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg">
                <img 
                  src={brand.image} 
                  alt={brand.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <h2 className="text-4xl md:text-6xl font-serif text-white tracking-wider drop-shadow-lg">
                    {brand.name.toUpperCase()}
                  </h2>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/2 flex flex-col justify-center">
              <h3 className="text-3xl font-serif text-ink mb-6">{brand.name}</h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {brand.description}
              </p>
              <Link 
                to={`/shop?brand=${brand.name}`}
                className="inline-block px-8 py-3 border border-ink text-ink hover:bg-ink hover:text-white transition-colors duration-300 uppercase tracking-widest text-sm font-medium self-start"
              >
                Shop {brand.name}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
