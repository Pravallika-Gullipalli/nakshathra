import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, Eye } from 'lucide-react';

interface ProductItem {
  id: number;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  rating: number;
  badge: string;
}

export const Products: React.FC = () => {
  const products: ProductItem[] = [
    {
      id: 1,
      name: 'Natural Hair Oil',
      category: 'Hair Care',
      description: 'Ancestral hair vitalizer infused with Bhringraj, Amla, Hibiscus, and cold-pressed coconut oil.',
      price: '₹450',
      image: '/assets/images/nakshathra_hair_oil_hero.png',
      rating: 5,
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'Sathu Maavu Health Mix',
      category: 'Healthy Foods',
      description: 'Traditional nutrition blend powder crafted with sprouted grains, nuts, and cardamoms.',
      price: '₹380',
      image: '/assets/images/sathu_maavu.png',
      rating: 4.9,
      badge: 'Homemade'
    },
    {
      id: 3,
      name: 'Shikakai Sathumavu Mix',
      category: 'Hair Care',
      description: 'Traditional organic hair wash powder containing raw Shikakai, curry leaves, and native herbs.',
      price: '₹240',
      image: '/assets/images/shikakai_mix.png',
      rating: 4.8,
      badge: 'Herbal Wash'
    },
    {
      id: 4,
      name: 'Curry Masal Powder',
      category: 'Healthy Foods',
      description: 'Authentic curry masala blend ground from premium handpicked whole spices and fresh curry leaves.',
      price: '₹180',
      image: '/assets/images/curry_masal.png',
      rating: 4.9,
      badge: 'Freshly Ground'
    },
    {
      id: 5,
      name: 'Nalangu Powder',
      category: 'Skin Care',
      description: 'Traditional herbal bath powder formulated with hibiscus, rose, and natural herbs for skin care.',
      price: '₹299',
      image: '/assets/images/nalangu_powder.png',
      rating: 4.8,
      badge: 'Herbal Glow'
    }
  ];

  return (
    <section id="products" className="py-20 md:py-28 relative overflow-hidden bg-white">
      {/* Background elements */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-softgreen/25 rounded-full blur-3xl pointer-events-none -mr-40" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-cream rounded-full blur-3xl pointer-events-none -ml-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-4 mb-16 text-center">
          <div className="inline-flex items-center space-x-2 text-primary font-display text-sm font-bold uppercase tracking-wider">
            <Sparkles size={16} />
            <span>Featured Collection</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">
            Our Signature <span className="text-gradient-primary">Homemade Products</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-base sm:text-lg text-dark/70 font-normal max-w-2xl mx-auto">
            Every product is hand-formulated in clean home conditions using strictly pure raw materials.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="bg-cream/20 hover:bg-white border border-primary/5 hover:border-primary/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full cursor-pointer relative"
            >
              {/* Product Image Frame */}
              <div className="relative aspect-square w-full overflow-hidden bg-cream/10">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                
                {/* Product Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-primary text-white font-display text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md">
                    {product.badge}
                  </span>
                </div>
              </div>

              {/* Product Content */}
              <div className="p-6 flex flex-col flex-grow text-left">
                {/* Category & Stars */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-display font-semibold uppercase tracking-wider text-primary/70">
                    {product.category}
                  </span>
                  <div className="flex items-center space-x-1 text-yellow-500">
                    <Star size={12} className="fill-current" />
                    <span className="text-xs font-bold font-body text-dark/70">{product.rating}</span>
                  </div>
                </div>

                {/* Name */}
                <h3 className="font-display font-bold text-lg text-dark mb-2 group-hover:text-primary transition-colors duration-300">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-dark/60 font-body text-sm leading-relaxed mb-6 flex-grow">
                  {product.description}
                </p>

                {/* Pricing & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-primary/5 mt-auto">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-dark/40 font-display font-semibold uppercase tracking-wider">Price</span>
                    <span className="text-xl font-display font-extrabold text-primary">{product.price}</span>
                  </div>
                  
                  {/* View Details CTA */}
                  <button className="flex items-center space-x-2 bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white px-4 py-2.5 rounded-full font-display text-xs font-bold transition-all duration-350">
                    <Eye size={14} />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
