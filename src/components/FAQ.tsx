import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const faqs: FAQItem[] = [
    {
      question: 'Are your products homemade?',
      answer: 'Yes, absolutely! Every single NAKSHATHRA product is prepared in small, hygienic home-batches using traditional processes. We do not use large-scale industrial factory setups, ensuring absolute care, freshness, and quality in every single container.'
    },
    {
      question: 'Are your ingredients organic?',
      answer: 'Yes, we source 100% organic, pesticide-free grains, seeds, and medicinal herbs directly from native organic farms. We maintain close relationships with local farmers to ensure we receive the rawest, most nutrient-rich ingredients.'
    },
    {
      question: 'How should the products be stored?',
      answer: 'Since we do not use synthetic chemical stabilizers or preservatives, we recommend storing our oils, powders, and creams in a cool, dry place away from direct sunlight. Always use a dry spoon for powders to prevent moisture from entering.'
    },
    {
      question: 'Do you use preservatives or artificial fragrances?',
      answer: 'Never. We do not add synthetic parabens, sulphates, artificial coloring, or chemical fragrances. The color and scent of our products come entirely from the natural herbs, flowers, and cold-pressed oils themselves.'
    },
    {
      question: 'Are your products suitable for daily use and sensitive skin?',
      answer: 'Yes! Because they are completely natural, free from chemical fillers, and crafted with traditional herbal knowledge, they are exceptionally gentle and ideal for everyday skin, hair, and body wellness. However, we always recommend doing a patch test first on sensitive skin.'
    }
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-28 relative overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-softgreen/20 rounded-full blur-3xl pointer-events-none -ml-40" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-4 mb-16 text-center">
          <div className="inline-flex items-center space-x-2 text-primary font-display text-sm font-bold uppercase tracking-wider">
            <Sparkles size={16} />
            <span>Support & Guidance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">
            Frequently Asked <span className="text-gradient-primary">Questions</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-base sm:text-lg text-dark/70 font-normal max-w-2xl mx-auto">
            Find answers to common queries regarding our organic ingredients, home formulation, and storage advice.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="border border-primary/5 hover:border-primary/20 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 bg-cream/10 hover:bg-white"
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer transition-colors duration-300 focus:outline-none"
                >
                  <div className="flex items-center space-x-4 pr-4">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 transition-colors duration-300 ${isOpen ? 'text-primary' : 'text-dark/40'}`} />
                    <span className={`font-display font-bold text-sm sm:text-base transition-colors duration-300 ${isOpen ? 'text-primary' : 'text-dark'}`}>
                      {faq.question}
                    </span>
                  </div>
                  
                  {/* Rotating Chevron */}
                  <div className={`p-1.5 rounded-full transition-all duration-300 ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-primary/5 text-primary'}`}>
                    <ChevronDown size={16} />
                  </div>
                </button>

                {/* Accordion Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-left border-t border-primary/5">
                        <p className="text-dark/70 font-body text-xs sm:text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
};
