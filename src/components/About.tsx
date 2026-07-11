import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShieldCheck, Sparkles, Sprout } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden bg-white">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-softgreen/20 rounded-full blur-3xl pointer-events-none -mr-40 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cream rounded-full blur-3xl pointer-events-none -ml-40 -mb-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Images & Frame */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative flex justify-center"
          >
            {/* Outline Accent Frame */}
            <div className="absolute inset-0 border-2 border-primary/10 rounded-[40px] transform translate-x-4 translate-y-4 -z-10 hidden sm:block" />
            
            {/* Primary Image Container */}
            <div className="relative rounded-[32px] overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] w-full max-w-md">
              <img
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop"
                alt="Homemade organic preparation process"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              
              {/* Image Badge overlay */}
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-md border border-white/50 flex items-center space-x-1.5">
                <Sprout size={14} className="text-primary" />
                <span className="font-display text-xs font-bold text-dark">Traditional Herbs</span>
              </div>
            </div>
            
            {/* Secondary Floating Image/Graphic */}
            <div className="absolute -bottom-8 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-primary/5 hidden md:flex items-center space-x-4 max-w-[260px] animate-float-medium">
              <div className="bg-softgreen p-2.5 rounded-xl text-primary">
                <Heart size={20} className="fill-primary/20" />
              </div>
              <div className="text-left">
                <p className="font-display text-sm font-bold text-dark">Made with Love</p>
                <p className="text-xs text-dark/60">Crafted at home for pure quality.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 text-primary font-display text-sm font-bold uppercase tracking-wider">
                <Sparkles size={16} />
                <span>Our Heritage</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-dark leading-tight">
                About <span className="text-gradient-primary">NAKSHATHRA</span>
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
            </div>

            <div className="space-y-4 font-body text-base text-dark/75 leading-relaxed">
              <p>
                <strong>NAKSHATHRA</strong> is a home-based organic brand dedicated to creating pure, handmade, and chemical-free products for everyday wellness. Our products are carefully prepared using multi-grains, natural herbs, traditional ingredients, and organic materials to provide nourishment for both the body and the mind.
              </p>
              <p>
                We offer a range of products for skin care, hair care, and healthy eating, all made with a focus on quality, freshness, and authenticity. Every product is crafted with love and traditional knowledge, ensuring that you receive the goodness of nature in its most natural form.
              </p>
              <p>
                At NAKSHATHRA, we believe that true beauty and health come from nature. Our mission is to promote a healthy, organic, and sustainable lifestyle by delivering homemade products that are safe, effective, and made with care for every family.
              </p>
            </div>

            {/* Icon Indicators grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary/10">
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary mt-1">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-dark">Chemical Free</h4>
                  <p className="text-xs text-dark/50">Zero parabens, sulfates, toxic chemicals.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary mt-1">
                  <Sprout size={18} />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-dark">100% Organic</h4>
                  <p className="text-xs text-dark/50">Sourced directly from native farms.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
