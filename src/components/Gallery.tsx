import { motion } from 'framer-motion';
import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const galleryItems = [
  { src: '/images/gallery-1.jpeg', title: 'High-Precision Printing', desc: 'Konica Minolta AccurioPress' },
  { src: '/images/gallery-2.jpeg', title: 'Creative Studio', desc: 'Professional Design Space' },
  { src: '/images/gallery-3.jpeg', title: 'SHREE MAA Storefront', desc: 'Bresthawar Pet, Raichur' },
  { src: '/images/gallery-4.jpeg', title: 'Digital Excellence', desc: 'Advanced Color Processing' },
  { src: '/images/gallery-5.jpeg', title: 'Crafting Memories', desc: 'Premium Album Finishing' },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-[1536px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              className="inline-block text-[10px] tracking-[0.5em] text-[#1E325A]/40 uppercase font-normal mb-4"
            >
              Visual Tour
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: 0.1 }} 
              className="text-4xl md:text-6xl font-normal text-[#1E325A] tracking-tighter"
            >
              Inside Our Studio
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.3 }} 
            className="text-sm md:text-base text-[#5E6470] opacity-80 max-w-sm font-normal"
          >
            Every image tells a story of precision, quality, and dedication to the craft of printing.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6">
          {galleryItems.map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ 
                opacity: 0, 
                y: 100,
                x: i % 2 === 0 ? -30 : 30, // Alternate slide direction
                rotate: i % 2 === 0 ? -2 : 2 // Slight rotation
              }} 
              whileInView={{ 
                opacity: 1, 
                y: 0, 
                x: 0,
                rotate: 0
              }} 
              viewport={{ once: true, margin: '-100px' }} 
              transition={{ 
                duration: 0.8, 
                delay: i * 0.1, 
                ease: [0.16, 1, 0.3, 1] 
              }}
              className={`group relative rounded-[2rem] md:rounded-[3rem] overflow-hidden cursor-pointer border border-[#1E325A]/5 ${
                i === 0 ? 'lg:col-span-8 lg:row-span-2 h-[400px] md:h-[600px]' : 
                i === 1 ? 'lg:col-span-4 h-[300px] md:h-[288px]' :
                i === 2 ? 'lg:col-span-4 h-[300px] md:h-[288px]' :
                'lg:col-span-6 h-[300px] md:h-[400px]'
              }`}
              onClick={() => setLightbox(i)}
            >
              <img src={item.src} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              
              {/* Permanent Text Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }} 
                  whileInView={{ y: 0, opacity: 1 }} 
                  transition={{ delay: 0.5 + (i * 0.1) }}
                >
                  <h3 className="text-xl md:text-2xl font-normal text-white mb-2 tracking-tight">{item.title}</h3>
                  <p className="text-xs md:text-sm text-white/60 font-normal tracking-wide uppercase">{item.desc}</p>
                </motion.div>
                
                <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[200] bg-[#1E325A]/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12" onClick={() => setLightbox(null)}>
          <button className="absolute top-10 right-10 w-14 h-14 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all border border-white/10">
            <X className="w-6 h-6 text-white" />
          </button>
          <motion.img 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            src={galleryItems[lightbox].src} 
            className="max-w-full max-h-[80vh] object-contain rounded-3xl shadow-2xl" 
          />
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center w-full px-6">
            <h3 className="text-2xl font-normal text-white mb-2">{galleryItems[lightbox].title}</h3>
            <p className="text-white/50 text-sm">{galleryItems[lightbox].desc}</p>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default Gallery;
