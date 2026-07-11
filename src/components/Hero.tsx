import React from 'react';
import { motion } from 'framer-motion';
import { LeafAnimation } from './LeafAnimation';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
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
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-gradient-to-br from-cream via-softgreen/40 to-cream"
    >
      {/* Background Floating Leaves */}
      <LeafAnimation />

      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full text-primary font-display text-sm font-semibold tracking-wide"
            >
              <Sparkles size={14} className="animate-pulse" />
              <span>100% Homemade & Pure</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-dark leading-tight">
                Pure Nature. <br />
                <span className="text-gradient-primary">Homemade with Love.</span>
              </h1>
              <p className="max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg md:text-xl text-dark/70 font-normal leading-relaxed">
                Experience the goodness of homemade organic products crafted with natural ingredients, traditional recipes, and pure dedication for healthy, everyday living.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => handleScrollTo('products')}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-display font-bold shadow-lg hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <span>Explore Products</span>
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => handleScrollTo('about')}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white hover:bg-cream text-primary border-2 border-primary/20 hover:border-primary px-8 py-4 rounded-full font-display font-bold shadow-sm hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <span>Learn More</span>
              </button>
            </motion.div>

            {/* Micro Stats Banner */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="pt-6 border-t border-primary/10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0"
            >
              <div className="text-center lg:text-left">
                <p className="text-2xl sm:text-3xl font-display font-bold text-primary">50+</p>
                <p className="text-xs sm:text-sm text-dark/60 font-medium">Handmade Recipes</p>
              </div>
              <div className="text-center lg:text-left border-x border-primary/10 px-4">
                <p className="text-2xl sm:text-3xl font-display font-bold text-primary">100%</p>
                <p className="text-xs sm:text-sm text-dark/60 font-medium">Organic Cert.</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-2xl sm:text-3xl font-display font-bold text-primary">5k+</p>
                <p className="text-xs sm:text-sm text-dark/60 font-medium">Happy Families</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Image with organic frames */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Design accents */}
            <div className="absolute inset-0 bg-primary/5 rounded-full filter blur-xl scale-75 -z-10 animate-pulse" />
            
            <div className="relative w-72 h-96 sm:w-80 sm:h-[450px] md:w-96 md:h-[500px]">
              {/* Premium Arch frame wrapper */}
              <div className="w-full h-full rounded-t-[150px] rounded-b-3xl overflow-hidden border-4 border-white shadow-2xl relative z-10 group cursor-pointer">
                <img
                  src="/assets/images/nakshathra_hair_oil_hero.png"
                  alt="Nakshathra Natural Hair Oil"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Visual Glassmorphic overlay cards */}
                <div className="absolute bottom-6 left-6 right-6 glass-panel p-4 rounded-2xl shadow-lg border border-white/50 text-left transition-transform duration-300 group-hover:translate-y-[-5px]">
                  <p className="font-display text-primary text-xs font-bold uppercase tracking-wider">Natural Hair Oil</p>
                  <p className="text-dark font-display font-semibold text-sm mt-0.5">Handmade with Organic Herbs</p>
                  <div className="flex items-center space-x-1 mt-2 text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="text-xs font-bold">★</span>
                    ))}
                    <span className="text-xs font-body text-dark/60 ml-2">(4.9/5 Trust)</span>
                  </div>
                </div>
              </div>

              {/* Back Decor Cards */}
              <div className="absolute top-10 -left-6 bg-white py-3 px-4 rounded-xl shadow-md flex items-center space-x-2 z-20 border border-primary/5 animate-float-slow">
                <span className="text-xl">🌿</span>
                <div className="text-left">
                  <p className="text-xs font-display font-bold text-dark">Chemical Free</p>
                  <p className="text-[10px] text-dark/50">Clean Ingredients</p>
                </div>
              </div>

              <div className="absolute bottom-32 -right-8 bg-white py-3 px-4 rounded-xl shadow-md flex items-center space-x-2 z-20 border border-primary/5 animate-float-medium">
                <span className="text-xl">🍯</span>
                <div className="text-left">
                  <p className="text-xs font-display font-bold text-dark">Traditional Craft</p>
                  <p className="text-[10px] text-dark/50">Generations of care</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Smooth scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 text-primary/45 animate-bounce pointer-events-none">
        <span className="text-xs font-display tracking-widest font-semibold uppercase">Scroll</span>
        <span className="w-1.5 h-3 border border-primary/40 rounded-full flex justify-center pt-0.5">
          <span className="w-0.5 h-1 bg-primary/60 rounded-full" />
        </span>
      </div>
    </section>
  );
};
