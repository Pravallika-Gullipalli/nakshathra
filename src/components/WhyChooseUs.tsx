import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Heart, Shield, Scroll, Timer, Globe, Sparkles } from 'lucide-react';

interface BenefitCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const WhyChooseUs: React.FC = () => {
  const benefits: BenefitCard[] = [
    {
      icon: <Leaf className="w-6 h-6 text-primary" />,
      title: '100% Organic Ingredients',
      description: 'We source pure, pesticide-free, natural crops and herbs directly from local organic growers.'
    },
    {
      icon: <Heart className="w-6 h-6 text-primary" />,
      title: 'Handmade with Care',
      description: 'Prepared in micro-batches with meticulous hygiene, love, and attention to preserve ingredient integrity.'
    },
    {
      icon: <Shield className="w-6 h-6 text-primary" />,
      title: 'Chemical-Free Products',
      description: 'Completely free from synthetic preservatives, artificial dyes, sulphates, parabens, and additives.'
    },
    {
      icon: <Scroll className="w-6 h-6 text-primary" />,
      title: 'Traditional Recipes',
      description: 'Formulated using ancestral wellness knowledge passed down through generations for authentic health.'
    },
    {
      icon: <Timer className="w-6 h-6 text-primary" />,
      title: 'Freshly Prepared',
      description: 'We prep fresh batches regularly rather than selling bulk stale inventories sat in warehouses.'
    },
    {
      icon: <Globe className="w-6 h-6 text-primary" />,
      title: 'Eco-Friendly Packaging',
      description: 'Consciously packaged in biodegradable, reusable, or recyclable containers to care for mother earth.'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
  };


  return (
    <section id="why-choose-us" className="py-20 md:py-28 relative overflow-hidden bg-gradient-to-b from-white to-cream">
      {/* Visual Accents */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-softgreen/15 rounded-full blur-3xl pointer-events-none -ml-36" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-primary font-display text-sm font-bold uppercase tracking-wider">
            <Sparkles size={16} />
            <span>Pure Commitment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">
            Why Choose <span className="text-gradient-primary">NAKSHATHRA</span>?
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-base sm:text-lg text-dark/70 font-normal max-w-2xl mx-auto">
            We bridge traditional wisdom and daily wellness, maintaining strict quality checks in every handmade jar.
          </p>
        </div>

        {/* Benefits Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-primary/5 hover:border-primary/20 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 text-left relative group overflow-hidden"
            >
              {/* Highlight bar on hover */}
              <span className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-2xl bg-softgreen flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>

              {/* Card Text */}
              <h3 className="font-display font-bold text-lg text-dark mb-3 group-hover:text-primary transition-colors">
                {benefit.title}
              </h3>
              <p className="text-dark/60 font-body text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
};
