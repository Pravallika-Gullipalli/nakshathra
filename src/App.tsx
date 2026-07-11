import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Ingredients } from './components/Ingredients';
import { Categories } from './components/Categories';
import { Products } from './components/Products';
import { Process } from './components/Process';
import { Values } from './components/Values';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-cream text-dark overflow-x-hidden antialiased">
      {/* Sticky header navigation */}
      <Navbar />
      
      {/* Hero section */}
      <Hero />
      
      {/* About story section */}
      <About />
      
      {/* Why Choose Us feature grid */}
      <WhyChooseUs />

      {/* Wholesome ingredients showcase */}
      <Ingredients />
      
      {/* Category showcase cards */}
      <Categories />
      
      {/* Featured mock products catalog */}
      <Products />
      
      {/* Timeline production workflow */}
      <Process />
      
      {/* Brand value statement cards */}
      <Values />
      
      {/* Client reviews slider */}
      <Testimonials />
      
      {/* Accordion FAQ questions */}
      <FAQ />
      
      {/* Business contact form */}
      <Contact />
      
      {/* Multi-column website footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/918985823273"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping group-hover:hidden" />
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.25 8.477 3.517 2.266 2.268 3.513 5.28 3.51 8.482-.006 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.73-1.464L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.409 0 9.814-4.38 9.817-9.75.002-2.592-1.01-5.033-2.856-6.88-1.848-1.848-4.301-2.865-6.894-2.866-5.4 0-9.803 4.377-9.806 9.747-.001 1.705.452 3.37 1.31 4.8l-.859 3.135 3.203-.836zm10.741-6.72c-.276-.139-1.636-.807-1.89-.899-.253-.092-.437-.139-.62.139-.184.277-.713.899-.873 1.084-.16.184-.32.207-.597.069-.276-.138-1.168-.43-2.223-1.372-.821-.733-1.376-1.639-1.537-1.916-.16-.277-.017-.427.121-.565.124-.124.276-.323.414-.485.138-.162.184-.277.276-.462.092-.185.046-.347-.023-.486-.069-.139-.62-1.493-.849-2.047-.223-.538-.47-.464-.649-.474-.166-.01-.356-.01-.546-.01-.19 0-.501.071-.762.357-.26.287-1 .978-1 2.387s1.022 2.766 1.166 2.96c.143.195 2.012 3.072 4.875 4.307.68.293 1.21.468 1.624.6.684.218 1.306.187 1.8.113.55-.083 1.636-.668 1.868-1.282.23-.615.23-1.143.16-1.282-.07-.14-.253-.231-.53-.369z"/>
        </svg>
      </a>
    </div>
  );
};

export default App;

