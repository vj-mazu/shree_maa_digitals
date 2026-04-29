import { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Quote from './components/Quote';
import Albums from './components/Albums';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [loaded, setLoaded] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowWhatsApp(window.scrollY > 800);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />
      
      <main
        className={`min-h-screen bg-[#f0f0f0] transition-opacity duration-1000 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Navbar />
        <Hero />
        <Marquee />
        <Services />
        <Gallery />
        <Quote />
        <Albums />
        <Testimonials />
        <About />
        <Contact />
        <Footer />

        {/* Floating WhatsApp Bubble */}
        <AnimatePresence>
          {showWhatsApp && (
            <motion.a
              href="https://wa.me/916361000941"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ scale: 0, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0, opacity: 0, y: 20 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl text-white group"
            >
              <MessageCircle className="w-8 h-8" />
              <span className="absolute right-full mr-4 px-4 py-2 bg-white text-[#1E325A] text-xs font-normal rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Chat with us
              </span>
            </motion.a>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}

export default App;
