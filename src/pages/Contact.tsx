import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-ink mb-4">Contact Us</h1>
        <div className="w-16 h-px bg-highlight mx-auto mb-6"></div>
        <p className="text-ink-light max-w-2xl mx-auto text-lg">
          We'd love to hear from you. Whether you have a question about sizes, styles, or anything else, our team is ready to answer all your questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Information */}
        <div className="space-y-12">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-serif text-ink mb-8">Get In Touch</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 text-highlight">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-medium text-ink mb-1">Visit Our Store</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    First Floor, Khursheed Market, Shop#117, Barkat-e-Hyderi North Nazimabad Town, Karachi, 74700, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 text-highlight">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-medium text-ink mb-1">Call or WhatsApp</h3>
                  <a href="tel:03122535953" className="text-gray-600 text-sm hover:text-highlight transition-colors">
                    03122535953
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 text-highlight">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-medium text-ink mb-1">Email Us</h3>
                  <a href="mailto:MoonUndergarments@gmail.com" className="text-gray-600 text-sm hover:text-highlight transition-colors">
                    MoonUndergarments@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <a 
                href="https://wa.me/923122535953" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-4 bg-[#25D366] text-white hover:bg-[#128C7E] transition-colors uppercase tracking-widest text-sm font-medium flex items-center justify-center gap-2 rounded-md"
              >
                <MessageCircle size={20} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-serif text-ink mb-8">Send Us a Message</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input 
                  type="text" 
                  id="firstName" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent"
                  placeholder="Jane"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input 
                  type="text" 
                  id="lastName" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                id="email" 
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent"
                placeholder="jane@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea 
                id="message" 
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight focus:border-transparent resize-none"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-ink text-white hover:bg-highlight transition-colors uppercase tracking-widest text-sm font-medium rounded-md"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Map */}
      <div className="mt-16 rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-[400px] relative">
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
          alt="Store Location Map" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-md text-center">
            <MapPin size={32} className="text-highlight mx-auto mb-3" />
            <h3 className="font-serif text-xl text-ink mb-2">Moon Undergarments</h3>
            <p className="text-gray-600 text-sm">
              First Floor, Khursheed Market, Shop#117, Barkat-e-Hyderi North Nazimabad Town, Karachi, 74700, Pakistan
            </p>
            <a 
              href="https://maps.google.com/?q=Khursheed+Market,+Barkat-e-Hyderi,+Karachi" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block mt-4 text-highlight font-medium hover:underline"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
