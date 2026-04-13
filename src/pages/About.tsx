export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-ink mb-4">About Us</h1>
        <div className="w-16 h-px bg-highlight mx-auto"></div>
      </div>

      <div className="flex flex-col md:flex-row gap-16 items-center mb-24">
        <div className="md:w-1/2">
          <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1000" 
              alt="Moon Undergarments Store" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        <div className="md:w-1/2">
          <h2 className="text-3xl font-serif text-ink mb-6">Our Story</h2>
          <div className="prose prose-lg text-gray-600">
            <p className="mb-6">
              Founded in the heart of Karachi, Moon Undergarments began with a simple yet powerful vision: to provide women with premium lingerie and nightwear that beautifully balances comfort, elegance, and style.
            </p>
            <p className="mb-6">
              We understand that what you wear underneath is just as important as what you wear on the outside. It's the foundation of your confidence, the secret to your comfort, and an expression of your personal style.
            </p>
            <p>
              Located in Barkat-e-Hyderi, North Nazimabad, our boutique has become a trusted destination for women seeking high-quality intimate apparel from renowned brands like Galaxy, Vanity, IFG, Expico, and Bebelle.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-primary/10 rounded-3xl p-12 text-center mb-24">
        <h2 className="text-3xl font-serif text-ink mb-6">Our Mission</h2>
        <p className="text-xl text-ink-light max-w-3xl mx-auto font-light italic">
          "To empower every woman by providing high-quality, perfectly fitting, and affordable lingerie that makes her feel confident, beautiful, and comfortable in her own skin."
        </p>
      </div>

      <div>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-ink mb-4">Why Choose Us</h2>
          <div className="w-16 h-px bg-highlight mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Premium Brands",
              description: "We carefully curate our collection from the most trusted and luxurious brands in the industry."
            },
            {
              title: "Comfortable Fabrics",
              description: "Every piece is selected for its superior fabric quality, ensuring all-day comfort and breathability."
            },
            {
              title: "Affordable Prices",
              description: "Luxury doesn't have to break the bank. We offer premium quality at accessible price points."
            },
            {
              title: "Trusted by Customers",
              description: "With a 5.0-star rating and over 66+ reviews, our commitment to customer satisfaction speaks for itself."
            }
          ].map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
              <h3 className="font-serif text-xl text-ink mb-4">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
