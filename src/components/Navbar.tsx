import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Ingredients', href: '#ingredients', id: 'ingredients' },
    { label: 'Categories', href: '#categories', id: 'categories' },
    { label: 'Products', href: '#products', id: 'products' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple scroll spy logic
      const scrollPosition = window.scrollY + 120; // offset for navbar height
      
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // navbar height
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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass-panel py-3 shadow-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/10 shadow-md group-hover:scale-110 transition-transform duration-300 bg-white">
              <img
                src="/assets/images/nakshathra_logo.png"
                alt="Nakshathra Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display font-bold text-xl tracking-wider text-primary group-hover:text-primary-hover transition-colors">
              NAKSHATHRA
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-display text-sm font-medium transition-all duration-300 cursor-pointer relative py-1 ${
                  activeSection === item.id
                    ? 'text-primary'
                    : 'text-dark/70 hover:text-primary'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full" />
                )}
              </button>
            ))}
            
            {/* Quick Action button */}
            <button
              onClick={() => handleNavClick('contact')}
              className="bg-primary hover:bg-primary-hover text-white px-5 py-2 rounded-full font-display text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-[2px] transition-all cursor-pointer"
            >
              Order Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark hover:text-primary transition-colors p-2 cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-x-0 top-[60px] glass-panel shadow-xl transition-all duration-300 lg:hidden overflow-hidden ${
          isOpen ? 'max-h-[450px] opacity-100 border-t border-primary/10' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 py-6 space-y-3 flex flex-col items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full py-2.5 text-center font-display font-medium rounded-xl transition-all cursor-pointer ${
                activeSection === item.id
                  ? 'bg-primary/10 text-primary'
                  : 'text-dark/70 hover:bg-primary/5 hover:text-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="w-full mt-4 bg-primary hover:bg-primary-hover text-white py-3 rounded-full font-display font-semibold text-center shadow-md transition-all cursor-pointer"
          >
            Order Now
          </button>
        </div>
      </div>
    </nav>
  );
};
