import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, MapPin, ArrowUp, X, Shield, ExternalLink, Mail } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Albums', href: '#albums' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const Footer = () => {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <footer className="bg-[#1E325A] text-white">
        <div className="max-w-[1536px] mx-auto px-6 sm:px-10 lg:px-16 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-4 mb-8">
                <img src="/images/ganpati.jpg" alt="Logo" className="w-14 h-14 rounded-full border-2 border-white/10 shadow-xl" />
                <div className="flex flex-col leading-none">
                  <span className="text-2xl font-normal text-white tracking-tighter">SHREE MAA</span>
                  <span className="text-[11px] tracking-[0.5em] text-white/40 font-normal uppercase">Digi Press</span>
                </div>
              </div>
              <p className="text-sm text-white/50 leading-relaxed font-normal max-w-xs mb-8">
                Premium digital printing & photo studio in Raichur. Preserving your finest memories with unmatched quality and precision.
              </p>
              <div className="flex gap-4">
                <a href="tel:6361000941" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors border border-white/10">
                  <Phone className="w-4 h-4 text-white/60" />
                </a>
                <a href="mailto:shreemaadigipress2511@gmail.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors border border-white/10">
                  <Mail className="w-4 h-4 text-white/60" />
                </a>
                <a href="https://wa.me/916361000941" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center hover:bg-[#25D366]/20 transition-colors border border-[#25D366]/20">
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-[10px] font-normal text-white/40 tracking-[0.4em] uppercase mb-10">Navigation</h4>
              <ul className="flex flex-col gap-4">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-white/60 hover:text-white transition-colors duration-300 font-normal flex items-center group">
                      <span className="w-0 group-hover:w-4 h-px bg-white/40 transition-all mr-0 group-hover:mr-2" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[10px] font-normal text-white/40 tracking-[0.4em] uppercase mb-10">Contact Us</h4>
              <ul className="flex flex-col gap-6">
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <Phone className="w-3.5 h-3.5 text-white/40" />
                  </div>
                  <a href="tel:6361000941" className="text-sm text-white/60 hover:text-white transition-colors font-normal leading-relaxed">
                    +91 6361000941<br/>
                    <span className="text-[10px] opacity-50">98862 94833 | 9900750330</span>
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <Mail className="w-3.5 h-3.5 text-white/40" />
                  </div>
                  <a href="mailto:shreemaadigipress2511@gmail.com" className="text-sm text-white/60 hover:text-white transition-colors font-normal leading-relaxed break-all">
                    shreemaadigipress2511@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <MapPin className="w-3.5 h-3.5 text-white/40" />
                  </div>
                  <a href="https://maps.app.goo.gl/ToNVoM7gEqhmScqR6" target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 hover:text-white transition-colors font-normal leading-relaxed">
                    Opp. R.K. Colour Lab,<br/>
                    Bresthawar Pet, Raichur
                  </a>
                </li>
              </ul>
            </div>

            {/* Privacy & Legal */}
            <div>
              <h4 className="text-[10px] font-normal text-white/40 tracking-[0.4em] uppercase mb-10">Legal & Privacy</h4>
              <p className="text-xs text-white/40 mb-6 font-normal leading-relaxed">
                We value your privacy. All your photographs and personal data are handled with the highest level of security.
              </p>
              <button 
                onClick={() => setShowPrivacy(true)} 
                className="group flex items-center gap-2 text-xs text-white bg-white/10 px-5 py-3 rounded-xl border border-white/10 hover:bg-white/20 transition-all"
              >
                <Shield className="w-3.5 h-3.5 text-[#25D366]" />
                Privacy Policy
                <ExternalLink className="w-3 h-3 opacity-30 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 py-8">
          <div className="max-w-[1536px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-[11px] text-white/20 font-normal tracking-widest uppercase">
              &copy; {new Date().getFullYear()} SHREE MAA Digi Press. All Rights Reserved.
            </p>
            <div className="flex items-center gap-8">
              <span className="text-[10px] text-white/10 uppercase tracking-[0.3em] font-normal">naitionsmooth</span>
              <button onClick={scrollToTop} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors border border-white/10" aria-label="Back to top">
                <ArrowUp className="w-4 h-4 text-white/40" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Modal */}
      <AnimatePresence>
        {showPrivacy && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[300] bg-[#1E325A]/80 backdrop-blur-2xl flex items-center justify-center p-6" onClick={() => setShowPrivacy(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-[2.5rem] max-w-2xl w-full max-h-[80vh] overflow-y-auto p-10 md:p-14 shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
              
              <button onClick={() => setShowPrivacy(false)} className="absolute top-8 right-8 w-12 h-12 rounded-full bg-[#1E325A]/5 flex items-center justify-center hover:bg-[#1E325A]/10 transition-colors">
                <X className="w-5 h-5 text-[#1E325A]" />
              </button>

              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 rounded-2xl bg-[#1E325A]/5 flex items-center justify-center border border-[#1E325A]/10">
                  <Shield className="w-7 h-7 text-[#1E325A]" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-normal text-[#1E325A] tracking-tighter leading-none">Privacy Policy</h2>
                  <p className="text-[10px] tracking-[0.3em] text-[#1E325A]/40 uppercase mt-2">SHREE MAA Digi Press</p>
                </div>
              </div>

              <div className="text-sm text-[#5E6470] leading-relaxed space-y-8 font-normal">
                <section>
                  <h3 className="text-[#1E325A] text-lg mb-3 font-normal">Data Privacy & Protection</h3>
                  <p>At SHREE MAA Digi Press, we understand that your photographs are precious and private. We handle every image with the utmost confidentiality and security. Once your order is processed and delivered, we do not store your personal photos on our primary servers unless requested for future re-prints.</p>
                </section>

                <section>
                  <h3 className="text-[#1E325A] text-lg mb-3 font-normal">Information We Collect</h3>
                  <p>We only collect information necessary to fulfill your orders, such as your name, contact number, and the digital files you provide for printing. We never share, sell, or rent your data to any third-party marketing services.</p>
                </section>

                <section>
                  <h3 className="text-[#1E325A] text-lg mb-3 font-normal">Your Rights</h3>
                  <p>You have the right to request the immediate deletion of your digital files from our local systems after the completion of your order. You can also contact us at any time to update your contact information.</p>
                </section>

                <div className="pt-8 border-t border-[#1E325A]/5 flex flex-col gap-2">
                  <p className="text-[11px] uppercase tracking-widest text-[#1E325A]/40">Last Updated</p>
                  <p className="text-sm text-[#1E325A]/60">April 2026 • Raichur, India</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Footer;
