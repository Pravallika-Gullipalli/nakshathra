import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, Sparkles, Map } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative overflow-hidden bg-cream/20">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -mr-48" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto space-y-4 mb-16 text-center">
          <div className="inline-flex items-center space-x-2 text-primary font-display text-sm font-bold uppercase tracking-wider">
            <Sparkles size={16} />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark tracking-tight">
            Connect With <span className="text-gradient-primary">NAKSHATHRA</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-base sm:text-lg text-dark/70 font-normal max-w-2xl mx-auto">
            Have questions about ingredients or custom batch orders? Drop us a line, and we will get back to you shortly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Details & Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            {/* Info Cards */}
            <div className="space-y-6 text-left">
              <h3 className="font-display font-bold text-2xl text-dark">Contact Information</h3>
              <p className="text-dark/65 font-body text-sm leading-relaxed mb-4">
                We prepare all items fresh at our homestead. We accept retail queries, customized wellness hampers, and bulk function bookings.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-dark">Our Address</h4>
                    <p className="text-xs sm:text-sm text-dark/60 mt-0.5 leading-relaxed">
                      Star Villa, 4th Cross Road, Gandhi Nagar, Adyar,<br />Chennai - 600020, Tamil Nadu, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-dark">Email Inquiries</h4>
                    <a href="mailto:hello@nakshathraorganic.com" className="text-xs sm:text-sm text-primary hover:underline mt-0.5 block">
                      hello@nakshathraorganic.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-dark">Call or WhatsApp</h4>
                    <div className="flex flex-col space-y-1">
                      <a href="tel:+918985823273" className="text-xs sm:text-sm text-dark/60 hover:text-primary mt-0.5 block">
                        +91 89858 23273 (Call)
                      </a>
                      <a href="https://wa.me/918985823273" target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-primary hover:underline block font-semibold">
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-dark">Operating Hours</h4>
                    <p className="text-xs sm:text-sm text-dark/60 mt-0.5 block">
                      Mon - Sat: 9:00 AM - 6:00 PM (IST)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium map placeholder */}
            <div className="relative rounded-[32px] overflow-hidden shadow-md border-2 border-white aspect-[16/9] w-full bg-softgreen/40 flex items-center justify-center group cursor-pointer">
              {/* Map grid background pattern */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-multiply transition-transform duration-700 group-hover:scale-105" 
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format&fit=crop')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-primary/5 z-0" />
              
              <div className="relative z-10 flex flex-col items-center space-y-2.5 text-center px-4">
                <div className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center shadow-lg animate-bounce">
                  <MapPin size={20} className="fill-white/20" />
                </div>
                <div>
                  <h5 className="font-display font-bold text-sm text-dark">Adyar Homestead, Chennai</h5>
                  <p className="text-[10px] text-dark/60 mt-0.5">Click to view on Google Maps</p>
                </div>
                <div className="inline-flex items-center space-x-1 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-primary border border-primary/10 text-[10px] font-display font-semibold shadow-sm">
                  <Map size={10} />
                  <span>Interactive Map Placeholder</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="bg-white border border-primary/5 rounded-[32px] p-8 sm:p-10 shadow-md h-full flex flex-col justify-center">
              <h3 className="font-display font-bold text-2xl text-dark text-left mb-6">Send A Message</h3>

              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-display font-semibold text-dark/60 tracking-wide uppercase">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full bg-cream/10 border border-primary/10 hover:border-primary/30 focus:border-primary focus:bg-white rounded-xl px-4 py-3 text-sm transition-all focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-display font-semibold text-dark/60 tracking-wide uppercase">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full bg-cream/10 border border-primary/10 hover:border-primary/30 focus:border-primary focus:bg-white rounded-xl px-4 py-3 text-sm transition-all focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-display font-semibold text-dark/60 tracking-wide uppercase">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 89858 23273"
                    className="w-full bg-cream/10 border border-primary/10 hover:border-primary/30 focus:border-primary focus:bg-white rounded-xl px-4 py-3 text-sm transition-all focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-display font-semibold text-dark/60 tracking-wide uppercase">Message details</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your inquiry or order details..."
                    className="w-full bg-cream/10 border border-primary/10 hover:border-primary/30 focus:border-primary focus:bg-white rounded-xl px-4 py-3 text-sm transition-all focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                  />
                </div>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-primary/10 border border-primary/20 text-primary py-3 px-4 rounded-xl text-sm font-semibold text-center"
                  >
                    🎉 Thank you! Message sent successfully. We will connect soon.
                  </motion.div>
                ) : (
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-primary-hover text-white py-3.5 px-6 rounded-full font-display font-bold shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                  >
                    <Send size={15} />
                    <span>Send Message</span>
                  </button>
                )}
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
