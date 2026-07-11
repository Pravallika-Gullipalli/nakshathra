import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, Sparkles } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  review: string;
}

export const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Aishwarya Ramesh',
      role: 'Chennai, TN',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop',
      rating: 5,
      review: "I have been using Nakshathra's Nalangu Maavu bath powder and Keshini Hair Oil for three months now. My hair fall has drastically reduced, and my skin feels incredibly soft. Knowing it is handmade by a family makes it even more special!"
    },
    {
      id: 2,
      name: 'Vikram Dev',
      role: 'Bangalore, KA',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=120&auto=format&fit=crop',
      rating: 5,
      review: "Their Sprouted Multigrain Health Mix has become a breakfast staple in our home. It tastes rich and authentic, completely unlike store-bought commercial health drinks. My kids love it!"
    },
    {
      id: 3,
      name: 'Priya Krishnan',
      role: 'Kochi, KL',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop',
      rating: 5,
      review: "Absolutely love the Rose Glow Face Serum! It absorbs quickly and gives a natural radiance without being sticky. The eco-friendly packaging is a huge plus. Highly recommend Nakshathra for anyone looking for authentic organic care."
    },
    {
      id: 4,
      name: 'Rajesh Kumar',
      role: 'Hyderabad, TS',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop',
      rating: 5,
      review: "The purity of their wild forest honey is unmatched. It has that raw botanical fragrance and tastes incredibly rich. Kudos to Nakshathra for maintaining such high handmade standards!"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  // Auto-play timer
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  // Slide animation variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 relative overflow-hidden bg-cream/40">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -ml-48" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-primary font-display text-sm font-bold uppercase tracking-wider">
            <Sparkles size={16} />
            <span>Community Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">
            Loved By <span className="text-gradient-primary">Healthy Families</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
        </div>

        {/* Testimonial slider wrap */}
        <div className="relative min-h-[380px] sm:min-h-[300px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-full bg-white border border-primary/5 rounded-[32px] p-8 sm:p-12 shadow-md relative text-left flex flex-col md:flex-row items-center md:items-start gap-8"
            >
              {/* Quote icon accent */}
              <Quote className="absolute top-6 right-8 text-primary/10 w-24 h-24 rotate-180 -z-0 pointer-events-none" />

              {/* Profile Image Column */}
              <div className="flex-shrink-0 relative z-10">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-softgreen shadow-md relative">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Text Review Column */}
              <div className="flex-grow space-y-4 relative z-10">
                {/* Stars */}
                <div className="flex items-center space-x-1 text-yellow-500">
                  {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-current" />
                  ))}
                </div>

                {/* Review body */}
                <p className="text-dark/80 font-body text-sm sm:text-base leading-relaxed italic">
                  "{testimonials[currentIndex].review}"
                </p>

                {/* Reviewer Details */}
                <div>
                  <h4 className="font-display font-bold text-lg text-dark">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-xs text-primary font-semibold uppercase tracking-wider">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between px-2 sm:-px-12 pointer-events-none z-20">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white hover:bg-primary hover:text-white text-dark/75 shadow-md flex items-center justify-center transition-all duration-300 pointer-events-auto border border-primary/5 cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white hover:bg-primary hover:text-white text-dark/75 shadow-md flex items-center justify-center transition-all duration-300 pointer-events-auto border border-primary/5 cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Bullet indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentIndex ? 'bg-primary w-6' : 'bg-primary/20 hover:bg-primary/40'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
