import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Albums', href: '#albums' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-lg py-3'
            : 'bg-transparent py-5 md:py-8'
        }`}
      >
        <div className="max-w-[1536px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between">
            {/* Brand with Ganpati Logo */}
            <a href="#home" className="flex items-center gap-4 group relative z-10">
              <div className="relative">
                <div className={`absolute inset-0 bg-white/20 blur-md rounded-full transition-opacity duration-500 ${scrolled ? 'opacity-0' : 'opacity-100'}`} />
                <img 
                  src="/images/ganpati.jpg" 
                  alt="SHREE MAA Logo" 
                  className="w-10 h-10 md:w-12 md:h-12 object-contain rounded-full border-2 border-white/20 relative z-10 shadow-lg group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className={`text-xl md:text-3xl font-normal tracking-tighter transition-all duration-500 ${
                  scrolled ? 'text-[#1E325A]' : 'text-white'
                }`}>
                  SHREE MAA
                </span>
                <span className={`text-[9px] md:text-[11px] tracking-[0.5em] font-normal uppercase transition-all duration-500 ${
                  scrolled ? 'text-[#1E325A]/40' : 'text-white/50'
                }`}>
                  Digi Press
                </span>
              </div>
            </a>

            {/* Desktop Links */}
            <ul className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={`text-[11px] font-normal tracking-[0.2em] uppercase transition-all duration-500 relative group ${
                    scrolled ? 'text-[#5E6470] hover:text-[#1E325A]' : 'text-white/70 hover:text-white'
                  }`}>
                    {link.label}
                    <span className={`absolute -bottom-1 left-0 w-0 h-[1px] transition-all duration-500 group-hover:w-full ${
                      scrolled ? 'bg-[#1E325A]' : 'bg-white'
                    }`} />
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-5">
              <motion.a href="tel:6361000941" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className={`flex items-center rounded-full px-6 py-2 gap-3 transition-all duration-500 shadow-xl ${
                  scrolled ? 'bg-[#1E325A] text-white' : 'bg-white text-[#1E325A]'
                }`}>
                <Phone className="w-3.5 h-3.5" />
                <span className="text-[10px] font-normal tracking-widest uppercase">Call Now</span>
              </motion.a>
            </div>

            {/* Mobile menu button */}
            <button 
              onClick={() => setIsOpen(true)} 
              className={`lg:hidden w-11 h-11 flex items-center justify-center rounded-full transition-all duration-500 ${
                scrolled 
                  ? 'bg-[#1E325A]/5 text-[#1E325A]' 
                  : 'bg-white/10 text-white'
              }`}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-white flex flex-col">
            <div className="flex justify-between items-center p-8">
              <div className="flex items-center gap-4">
                <img src="/images/ganpati.jpg" alt="Logo" className="w-12 h-12 rounded-full border-2 border-[#1E325A]/10 shadow-md" />
                <div className="flex flex-col leading-none">
                  <span className="text-2xl font-normal text-[#1E325A] tracking-tighter">SHREE MAA</span>
                  <span className="text-[10px] tracking-[0.5em] text-[#1E325A]/40 font-normal uppercase">Digi Press</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1E325A]/5" aria-label="Close menu">
                <X className="w-6 h-6 text-[#1E325A]" />
              </button>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a key={link.label} href={link.href} onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="text-4xl font-normal text-[#1E325A] tracking-tighter">
                  {link.label}
                </motion.a>
              ))}
              <div className="flex gap-4 mt-8">
                 <a href="tel:6361000941" className="w-14 h-14 rounded-full bg-[#1E325A] flex items-center justify-center text-white shadow-xl">
                   <Phone className="w-6 h-6" />
                 </a>
                 <a href="https://wa.me/916361000941" className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-xl">
                   <MessageCircle className="w-6 h-6" />
                 </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
