import { motion } from 'framer-motion';
import { Sparkles, Phone, MessageCircle, ArrowUpRight } from 'lucide-react';

const Hero = () => {
  return (
    <div id="home" className="w-full h-screen bg-[#1E325A] overflow-hidden">
      <section className="relative w-full h-full md:rounded-b-[3rem] lg:rounded-b-[5rem] overflow-hidden shadow-2xl flex flex-col items-center">
        {/* Video Background - Full Bleed at top for clear visuals */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover z-0 brightness-[0.85] contrast-[1.05]" 
          poster="/images/gallery-3.jpeg"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Minimal Dark Overlay - Only enough for readability, keeping video clear */}
        <div className="absolute inset-0 z-1 bg-black/20 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-32 z-1 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

        {/* Content Layer */}
        <div className="relative z-10 w-full h-full flex flex-col items-center px-4 md:px-6">
          {/* Spacer for fixed navbar */}
          <div className="h-28 md:h-32 lg:h-40 w-full shrink-0" />

          {/* Text Container */}
          <div className="w-full flex flex-col items-center text-center max-w-5xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-sm mx-auto mb-6 w-fit"
            >
              <Sparkles className="w-3.5 h-3.5 text-white/80" />
              <span className="text-[10px] md:text-[12px] font-normal text-white/90 tracking-[0.2em] uppercase">Digital Printing Studio</span>
            </motion.div>

            {/* Heading - Responsive scaling to prevent blocking video on mobile */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-[40px] leading-[1.1] sm:text-6xl md:text-7xl lg:text-[90px] font-normal text-white mb-6 tracking-tighter lg:leading-[0.95] drop-shadow-xl"
            >
              Fill Your Memories
              <br />
              With Colours
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[13px] sm:text-base md:text-lg text-white/70 max-w-xl mx-auto font-normal leading-relaxed mb-10"
            >
              Premium photo albums, wedding photography & digital printing. 
              High quality colour printing in Raichur.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap justify-center items-center gap-4"
            >
              <motion.a href="tel:6361000941" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="flex items-center bg-white text-[#1E325A] rounded-full px-7 py-3.5 gap-3 hover:bg-white/90 transition-all shadow-xl">
                <Phone className="w-4 h-4" />
                <span className="text-[11px] font-normal tracking-widest uppercase">Call Now</span>
              </motion.a>
              
              <motion.a href="https://wa.me/916361000941" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="flex items-center bg-white/10 backdrop-blur-xl text-white rounded-full px-7 py-3.5 gap-3 hover:bg-white/20 transition-all border border-white/20">
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span className="text-[11px] font-normal tracking-widest uppercase">WhatsApp</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Stats Card - Hidden on small mobile to clear the video view */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute bottom-10 left-10 hidden sm:flex flex-col gap-4 p-7 rounded-[2rem] bg-white/5 backdrop-blur-3xl border border-white/10 shadow-2xl"
          >
            <div>
              <span className="text-4xl font-normal text-white tracking-tighter">5000+</span>
              <p className="text-[9px] font-normal text-white/40 uppercase tracking-[0.4em] mt-1">Albums Delivered</p>
            </div>
            <div className="w-full h-[1px] bg-white/10" />
            <motion.a href="tel:6361000941" className="flex items-center gap-2 text-white/40 hover:text-white transition-all group">
              <span className="text-[9px] uppercase tracking-[0.3em] font-normal">Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>
          </motion.div>

          {/* Bottom Right Cutout - RIVR Signature */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute bottom-0 right-0 p-6 pt-10 pl-16 bg-[#f0f0f0] rounded-tl-[4rem] flex items-center gap-8 shadow-none"
          >
            {/* Masking SVGs */}
            <div className="absolute -top-[4rem] right-0 w-[4rem] h-[4rem] pointer-events-none">
              <svg width="100%" height="100%" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M64 64V0C64 35.3462 35.3462 64 0 64H64Z" fill="#f0f0f0"/>
              </svg>
            </div>
            <div className="absolute bottom-0 -left-[4rem] w-[4rem] h-[4rem] pointer-events-none">
              <svg width="100%" height="100%" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M64 64H0C35.3462 64 64 35.3462 64 0V64Z" fill="#f0f0f0"/>
              </svg>
            </div>

            <div className="flex flex-col items-end text-right">
              <span className="text-[9px] text-[#1E325A]/40 uppercase tracking-[0.4em] mb-1 font-normal">Services</span>
              <span className="text-2xl font-normal text-[#1E325A] tracking-tighter">Explore</span>
            </div>
            
            <a href="#services" className="w-16 h-16 rounded-full bg-[#1E325A] flex items-center justify-center group hover:bg-[#1E325A]/90 transition-all">
              <ArrowUpRight className="w-6 h-6 text-white group-hover:rotate-45 transition-transform duration-500" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
