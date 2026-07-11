import React from 'react';
import { motion } from 'framer-motion';
import { Award, Droplet, Globe, Heart, Sparkles } from 'lucide-react';

interface ValueCard {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const Values: React.FC = () => {
  const values: ValueCard[] = [
    {
      icon: <Droplet className="w-6 h-6 text-primary" />,
      title: 'Purity First',
      description: 'We commit to 100% natural, unadulterated botanical ingredients. What you see is what nature made.'
    },
    {
      icon: <Globe className="w-6 h-6 text-primary" />,
      title: 'Sustainability',
      description: 'Caring for the planet through biodegradable boxes, reusable glass containers, and local sourcing.'
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: 'Premium Quality',
      description: 'Every grain is handpicked, every oil is cold-pressed, and every powder is milled under strict supervision.'
    },
    {
      icon: <Heart className="w-6 h-6 text-primary" />,
      title: 'Customer Trust',
      description: 'No misleading claims or complex chemicals. Honest pricing and transparent home preparation roots.'
    }
  ];

  return (
    <section id="values" className="py-20 md:py-28 relative overflow-hidden bg-white">
      {/* Decorative Blur BG */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-primary font-display text-sm font-bold uppercase tracking-wider">
            <Sparkles size={16} />
            <span>Our Foundation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">
            Our Core <span className="text-gradient-primary">Brand Values</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-base sm:text-lg text-dark/70 font-normal max-w-2xl mx-auto">
            These values govern how we make our items and interact with our community.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((val, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-cream/30 hover:bg-white p-8 rounded-[32px] border border-primary/5 hover:border-primary/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center relative group"
            >
              {/* Highlight background circles */}
              <div className="absolute top-6 right-6 w-20 h-20 bg-primary/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 ease-out -z-10" />

              {/* Icon Bubble */}
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm border border-primary/5 group-hover:scale-110 transition-transform duration-300">
                {val.icon}
              </div>

              {/* Title */}
              <h3 className="font-display font-bold text-lg text-dark mb-3 group-hover:text-primary transition-colors">
                {val.title}
              </h3>

              {/* Description */}
              <p className="text-dark/60 font-body text-xs sm:text-sm leading-relaxed">
                {val.description}
              </p>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};
