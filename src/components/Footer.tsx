import React from 'react';
import { Leaf, Globe, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-primary text-white pt-16 pb-8 relative overflow-hidden">
      {/* Decorative leaf shapes in footer background */}
      <div className="absolute -bottom-10 -left-10 text-white/5 pointer-events-none w-64 h-64 select-none">
        <Leaf size={256} className="rotate-[110deg] fill-current" />
      </div>
      <div className="absolute -top-10 -right-10 text-white/5 pointer-events-none w-64 h-64 select-none">
        <Leaf size={256} className="rotate-[-30deg] fill-current" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10 text-left">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => handleScrollTo('home')}>
              <div className="w-9 h-9 rounded-full overflow-hidden border border-white/20 shadow-md bg-white">
                <img
                  src="/assets/images/nakshathra_logo.png"
                  alt="Nakshathra Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display font-bold text-xl tracking-wider">
                NAKSHATHRA
              </span>
            </div>
            <p className="text-white/70 font-body text-sm leading-relaxed max-w-sm">
              A home-based organic brand dedicated to creating pure, handmade, and chemical-free products for everyday wellness and healthy living.
            </p>
            
            {/* Social icons */}
            <div className="flex items-center space-x-4 pt-2 text-white">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-105" aria-label="Instagram">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-105" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-105" aria-label="Youtube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-all duration-300 hover:scale-105" aria-label="Website">
                <Globe size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-secondary">Quick Links</h3>
            <ul className="space-y-2.5 text-sm font-body text-white/80">
              {['home', 'about', 'ingredients', 'process', 'testimonials', 'faq', 'contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => handleScrollTo(item)}
                    className="hover:text-secondary hover:translate-x-1 transition-all duration-300 cursor-pointer uppercase text-xs tracking-wider"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-secondary">Categories</h3>
            <ul className="space-y-2.5 text-sm font-body text-white/80">
              {['Skin Care', 'Hair Care', 'Healthy Foods', 'Herbal Products', 'Natural Powders', 'Wellness Essentials'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => handleScrollTo('categories')}
                    className="hover:text-secondary hover:translate-x-1 transition-all duration-300 cursor-pointer text-xs"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-secondary">Newsletter</h3>
            <p className="text-white/70 font-body text-xs leading-relaxed">
              Subscribe to receive updates on fresh batches, seasonal herbs, and traditional wellness tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-white/10 border border-white/20 focus:border-white focus:bg-white focus:text-primary rounded-xl px-4 py-2 text-xs transition-all focus:outline-none placeholder:text-white/40"
              />
              <button className="bg-white text-primary hover:bg-secondary hover:text-white px-4 py-2 rounded-xl text-xs font-display font-bold shadow-md transition-all duration-300 cursor-pointer">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-body text-white/60 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} NAKSHATHRA. All rights reserved.</p>
          <div className="flex items-center space-x-1">
            <span>Designed with</span>
            <Heart size={10} className="text-red-400 fill-red-400 animate-pulse" />
            <span>for</span>
            <span className="font-display font-semibold text-white/90 tracking-wider">NAKSHATHRA</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
