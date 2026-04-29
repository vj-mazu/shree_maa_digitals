import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Star, Camera } from 'lucide-react';

const albums = [
  { 
    id: 1, 
    title: 'Elite Wedding E-Albums', 
    category: 'Digital Studio', 
    image: '/images/gallery-1.jpeg',
    stats: '150+ Pages',
    rating: 4.9,
    desc: 'High-definition digital albums with interactive page-turning and cloud storage.'
  },
  { 
    id: 2, 
    title: 'Heritage Silk Collections', 
    category: 'Premium Print', 
    image: '/images/gallery-2.jpeg',
    stats: 'Silk Finish',
    rating: 5.0,
    desc: 'Luxurious silk-matti albums designed for multigenerational durability.'
  },
  { 
    id: 3, 
    title: 'Cinematic Studio Portfolios', 
    category: 'Professional', 
    image: '/images/gallery-3.jpeg',
    stats: '8K Resolution',
    rating: 4.8,
    desc: 'Bespoke portfolios for models and artists with custom color grading.'
  },
  { 
    id: 4, 
    title: 'Corporate Event Highlights', 
    category: 'Business', 
    image: '/images/gallery-4.jpeg',
    stats: 'Glossy Finish',
    rating: 4.7,
    desc: 'Complete coverage and documentation for corporate summits and launches.'
  },
  { 
    id: 5, 
    title: 'Personal Photobooks', 
    category: 'Personal', 
    image: '/images/gallery-5.jpeg',
    stats: 'Custom Binding',
    rating: 4.9,
    desc: 'Capture everyday moments in a professionally bound, high-quality photobook.'
  },
  { 
    id: 6, 
    title: 'Luxury Leather Series', 
    category: 'Elite', 
    image: '/images/gallery-2.jpeg',
    stats: 'Handcrafted',
    rating: 5.0,
    desc: 'The pinnacle of album luxury with genuine leather covers and gold leafing.'
  },
];

const Albums = () => {
  return (
    <section id="albums" className="section-padding bg-[#f0f0f0]">
      <div className="max-w-[1536px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              className="inline-block text-[10px] tracking-[0.5em] text-[#1E325A]/40 uppercase font-normal mb-4"
            >
              Our Masterpieces
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: 0.1 }} 
              className="text-4xl md:text-6xl font-normal text-[#1E325A] tracking-tighter mb-6"
            >
              Featured Albums
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }} 
              viewport={{ once: true }} 
              transition={{ delay: 0.3 }}
              className="text-[#5E6470] opacity-80 font-normal leading-relaxed max-w-lg"
            >
              From digital e-albums to handcrafted leather series, explore our diverse range of premium album solutions.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }} 
            className="flex items-center gap-6 p-4 rounded-3xl bg-white shadow-sm border border-white"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-[#1E325A]/10 flex items-center justify-center overflow-hidden">
                  <img src={`/images/gallery-${(i % 5) + 1}.jpeg`} className="w-full h-full object-cover" alt="User" />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-normal text-[#1E325A]">4.9/5.0 Rating</span>
              <span className="text-[10px] text-[#1E325A]/40 uppercase tracking-widest">By 500+ Happy Couples</span>
            </div>
          </motion.div>
        </div>

        {/* Detailed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {albums.map((album, i) => (
            <motion.div
              key={album.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col h-full bg-white rounded-[2.5rem] overflow-hidden hover:shadow-2xl transition-all duration-700 border border-white"
            >
              {/* Image Area */}
              <div className="relative h-[300px] overflow-hidden">
                <img 
                  src={album.image} 
                  alt={album.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[9px] font-normal text-[#1E325A] uppercase tracking-widest shadow-sm">
                    {album.category}
                  </span>
                </div>
                <div className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white flex items-center justify-center -rotate-45 group-hover:rotate-0 transition-transform duration-500 shadow-xl scale-0 group-hover:scale-100">
                  <ArrowUpRight className="w-5 h-5 text-[#1E325A]" />
                </div>
              </div>
              
              {/* Content Area */}
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-3 h-3 ${s <= Math.floor(album.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <span className="text-[10px] font-normal text-[#1E325A]/40 uppercase tracking-[0.2em]">{album.rating} Score</span>
                </div>
                
                <h3 className="text-2xl font-normal text-[#1E325A] mb-3 tracking-tight group-hover:text-[#1E325A]/80 transition-colors">
                  {album.title}
                </h3>
                
                <p className="text-sm text-[#5E6470] font-normal leading-relaxed mb-6 opacity-80">
                  {album.desc}
                </p>
                
                <div className="mt-auto pt-6 border-t border-[#1E325A]/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#1E325A]/60">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-[11px] uppercase tracking-widest font-normal">{album.stats}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#1E325A]/60">
                    <Camera className="w-4 h-4" />
                    <span className="text-[11px] uppercase tracking-widest font-normal">HD PRO</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <a href="#contact" className="inline-flex items-center gap-4 px-10 py-4 bg-[#1E325A] text-white rounded-full text-sm font-normal tracking-[0.2em] uppercase hover:bg-[#1E325A]/90 transition-all shadow-xl shadow-[#1E325A]/20">
            Customize Your Album <ArrowUpRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Albums;
