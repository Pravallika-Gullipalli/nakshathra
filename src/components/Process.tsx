import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Scroll, Sparkles, ShieldCheck, Package, Truck, Compass } from 'lucide-react';

interface ProcessStep {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const Process: React.FC = () => {
  const steps: ProcessStep[] = [
    {
      number: '01',
      icon: <Sprout className="w-6 h-6" />,
      title: 'Natural Ingredients',
      description: 'Sourcing pesticide-free raw leaves, herbs, and sprouted grains from sustainable farms.'
    },
    {
      number: '02',
      icon: <Scroll className="w-6 h-6" />,
      title: 'Traditional Preparation',
      description: 'Formulating blends based on age-old recipes to retain natural nutrients and energy.'
    },
    {
      number: '03',
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Handmade Production',
      description: 'Carefully blending ingredients in controlled home environments with absolute purity.'
    },
    {
      number: '04',
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Quality Check',
      description: 'Reviewing color, texture, and aroma profiles to ensure no batch deviates from standards.'
    },
    {
      number: '05',
      icon: <Package className="w-6 h-6" />,
      title: 'Eco-Friendly Packing',
      description: 'Sterilizing glass jars and biodegradable pouches to securely seal the freshness.'
    },
    {
      number: '06',
      icon: <Truck className="w-6 h-6" />,
      title: 'Delivered Fresh',
      description: 'Shipping micro-batches immediately to your doorstep for maximum wellness potency.'
    }
  ];

  return (
    <section id="process" className="py-20 md:py-28 relative overflow-hidden bg-cream/10">
      {/* Background Decor */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none -mr-40" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none -ml-40" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-4 mb-20 text-center">
          <div className="inline-flex items-center space-x-2 text-primary font-display text-sm font-bold uppercase tracking-wider">
            <Compass size={16} />
            <span>Workflow Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">
            Our Traditional <span className="text-gradient-primary">Creation Process</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-base sm:text-lg text-dark/70 font-normal max-w-2xl mx-auto">
            From the seed in the soil to the seal on your package, we monitor every step with precision and care.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Horizontal line connector (desktop only) */}
          <div className="absolute top-[60px] left-10 right-10 h-[2px] border-t-2 border-dashed border-primary/20 z-0 hidden lg:block" />

          {/* Vertical line connector (mobile only) */}
          <div className="absolute left-[36px] top-6 bottom-6 w-[2px] border-l-2 border-dashed border-primary/20 z-0 lg:hidden" />

          {/* Process Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 lg:gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-row lg:flex-col items-start lg:items-center text-left lg:text-center group"
              >
                {/* Timeline Node Icon */}
                <div className="relative flex-shrink-0 z-10 lg:mb-6">
                  {/* Outer circle decoration */}
                  <div className="w-[72px] h-[72px] rounded-full bg-white border border-primary/10 group-hover:border-primary/40 flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:scale-115 transition-all duration-300 relative">
                    <div className="w-12 h-12 rounded-full bg-softgreen text-primary flex items-center justify-center">
                      {step.icon}
                    </div>
                    {/* Step indicator tag */}
                    <span className="absolute -top-1.5 -right-1.5 bg-primary text-white font-display text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Step Details */}
                <div className="ml-6 lg:ml-0 lg:px-3 text-left lg:text-center mt-2 lg:mt-0">
                  <h3 className="font-display font-bold text-base text-dark mb-2 group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-dark/60 font-body leading-relaxed max-w-[240px] mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
