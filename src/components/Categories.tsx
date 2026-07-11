import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface CategoryItem {
  name: string;
  description: string;
  tag: string;
}

export const Categories: React.FC = () => {
  const categories: CategoryItem[] = [
    {
      name: 'Skin Care',
      description: 'Handcrafted creams, clay masks, and face serums prepared with fresh botanical extracts.',
      tag: 'Radiant Glow'
    },
    {
      name: 'Hair Care',
      description: 'Traditional hair oils, powders, and herbal cleansers infused with hibiscus and rosemary.',
      tag: 'Strength & Volume'
    },
    {
      name: 'Healthy Foods',
      description: 'Pure honey, homemade spice mixes, and multi-grain diet blends for organic nutrition.',
      tag: 'Pure Nutrition'
    },
    {
      name: 'Herbal Products',
      description: 'Cold-pressed extracts, botanical tonics, and direct farm herbal leaves for detoxing.',
      tag: 'Ancient Remedy'
    },
    {
      name: 'Natural Powders',
      description: 'Sun-dried organic herbs ground to fine powders for skin care, health, and dietary intake.',
      tag: 'Raw & Active'
    },
    {
      name: 'Wellness Essentials',
      description: 'Aromatherapy oils, therapeutic steam inhalation blends, and daily detox infusions.',
      tag: 'Mind & Body'
    }
  ];

  return (
    <section id="categories" className="py-20 md:py-28 relative overflow-hidden bg-cream/30">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -mr-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none -ml-48" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-4 mb-16 text-center">
          <div className="inline-flex items-center space-x-2 text-primary font-display text-sm font-bold uppercase tracking-wider">
            <Sparkles size={16} />
            <span>Product Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">
            Explore Our <span className="text-gradient-primary">Organic Collections</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-base sm:text-lg text-dark/70 font-normal max-w-2xl mx-auto">
            Carefully curated collections crafted to enrich your lifestyle with pure, natural organic ingredients.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="bg-white border border-primary/5 hover:border-primary/20 p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left group relative overflow-hidden"
            >
              {/* Subtle top decoration bar */}
              <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="space-y-4">
                {/* Header Tag */}
                <div className="flex items-center justify-between">
                  <span className="bg-softgreen text-primary font-display text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm">
                    {category.tag}
                  </span>
                  
                  {/* Circular Arrow Icon */}
                  <div className="w-8 h-8 rounded-full bg-primary/5 group-hover:bg-primary text-primary group-hover:text-white flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight size={16} />
                  </div>
                </div>

                {/* Category Details */}
                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-dark group-hover:text-primary transition-colors duration-300 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-dark/60 font-body text-xs sm:text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>
              
              {/* Card light overlay border decoration */}
              <div className="absolute inset-0 border border-primary/5 group-hover:border-primary/10 rounded-[32px] pointer-events-none transition-all duration-300" />
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};
