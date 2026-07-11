import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sprout } from 'lucide-react';

interface Ingredient {
  name: string;
  localName: string;
  category: 'grains' | 'nuts' | 'pulses';
  benefit: string;
  image: string;
}

export const Ingredients: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'grains' | 'nuts' | 'pulses'>('all');

  const list: Ingredient[] = [
    {
      name: 'Almonds',
      localName: 'Badam',
      category: 'nuts',
      benefit: 'Rich in protein, vitamin E, and antioxidants for brain and skin nourishment.',
      image: '/assets/images/ingredients/ingredient_0_3.png'
    },
    {
      name: 'Cashew Nuts',
      localName: 'Munthiri',
      category: 'nuts',
      benefit: 'Contains healthy fats and magnesium to boost energy levels naturally.',
      image: '/assets/images/ingredients/ingredient_5_1.png'
    },
    {
      name: 'Finger Millet',
      localName: 'Sprouted Ragi',
      category: 'grains',
      benefit: 'An exceptional source of calcium and iron, excellent for bone health.',
      image: '/assets/images/ingredients/ingredient_3_4.png'
    },
    {
      name: 'Pearl Millet',
      localName: 'Kambu / Bajra',
      category: 'grains',
      benefit: 'High in fiber and essential minerals, promotes optimal digestion.',
      image: '/assets/images/ingredients/ingredient_0_1.png'
    },
    {
      name: 'Traditional Red Rice',
      localName: 'Sigappu Arisi',
      category: 'grains',
      benefit: 'Retains vitamin B complex and fiber, helping manage glucose levels.',
      image: '/assets/images/ingredients/ingredient_0_4.png'
    },
    {
      name: 'Green Gram',
      localName: 'Pasi Paruppu / Mung',
      category: 'pulses',
      benefit: 'A plant-based protein powerhouse that is light and easy to digest.',
      image: '/assets/images/ingredients/ingredient_5_4.png'
    },
    {
      name: 'Black Kavuni Rice',
      localName: 'Kavuni Arisi',
      category: 'grains',
      benefit: 'Loaded with anthocyanin antioxidants for cellular detox and health.',
      image: '/assets/images/ingredients/ingredient_1_5.png'
    },
    {
      name: 'Bengal Gram',
      localName: 'Pottukadalai',
      category: 'pulses',
      benefit: 'Provides clean dietary proteins and supports muscle recovery.',
      image: '/assets/images/ingredients/ingredient_0_2.png'
    },
    {
      name: 'Sorghum',
      localName: 'Cholam / Jowar',
      category: 'grains',
      benefit: 'Gluten-free grain packed with copper, iron, and dietary fibers.',
      image: '/assets/images/ingredients/ingredient_4_0.png'
    },
    {
      name: 'Horse Gram',
      localName: 'Kollu',
      category: 'pulses',
      benefit: 'A traditional grain used to aid weight management and body warmth.',
      image: '/assets/images/ingredients/ingredient_2_1.png'
    },
    {
      name: 'White Sesame Seeds',
      localName: 'Vellai Ellu',
      category: 'nuts',
      benefit: 'Packed with healthy oils and zinc to enrich hair follicles and skin cells.',
      image: '/assets/images/ingredients/ingredient_4_3.png'
    },
    {
      name: 'Organic Maize',
      localName: 'Makka Cholam / Corn',
      category: 'grains',
      benefit: 'Rich in lutein and zeaxanthin carotenoids to support eye health.',
      image: '/assets/images/ingredients/ingredient_3_0.png'
    }
  ];

  const filteredList = activeTab === 'all' ? list : list.filter(item => item.category === activeTab);

  return (
    <section id="ingredients" className="py-20 md:py-28 relative overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-softgreen/10 rounded-full blur-3xl pointer-events-none -ml-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 text-primary font-display text-sm font-bold uppercase tracking-wider">
            <Sprout size={16} />
            <span>Pure Raw Materials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">
            Our Native <span className="text-gradient-primary">Ingredients Showcase</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-base sm:text-lg text-dark/70 font-normal max-w-2xl mx-auto">
            We use these exact sprouted grains, wholesome nuts, and local pulses in our homemade formulations. Sun-dried and raw for maximum nutrition.
          </p>
        </div>

        {/* Categories Tabs Filter */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Ingredients' },
            { id: 'grains', label: 'Grains & Millets' },
            { id: 'nuts', label: 'Nuts & Seeds' },
            { id: 'pulses', label: 'Pulses & Grams' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-full font-display text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer shadow-sm ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-primary/20 shadow-md'
                  : 'bg-cream/40 text-dark/75 hover:bg-cream hover:text-primary border border-primary/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Ingredients Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredList.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.name}
                className="bg-cream/10 border border-primary/5 hover:border-primary/20 p-5 rounded-[28px] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center group cursor-pointer"
              >
                {/* Circular image node */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-primary/10 shadow-inner bg-white mb-4 group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Name details */}
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-sm sm:text-base text-dark group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-primary font-semibold font-display italic">
                    {item.localName}
                  </p>
                </div>

                {/* Health benefit details */}
                <p className="text-[10px] sm:text-xs text-dark/65 font-body leading-relaxed mt-3 border-t border-primary/5 pt-2 max-w-[190px]">
                  {item.benefit}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
      </div>
    </section>
  );
};
