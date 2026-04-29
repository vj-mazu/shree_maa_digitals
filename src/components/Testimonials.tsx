import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Wedding Photography Client',
    text: 'The quality of the JRGB printing is unmatched in Raichur. Our wedding album looks like a cinematic masterpiece. Highly recommend SHREE MAA!',
    rating: 5
  },
  {
    name: 'Priyanka K.',
    role: 'E-Album Customer',
    text: 'The digital e-album is so convenient for sharing with family abroad. The interactive pages and high resolution are fantastic.',
    rating: 5
  },
  {
    name: 'Vikram Singh',
    role: 'Corporate Client',
    text: 'Professional, timely, and high-quality branding solutions. We use them for all our company calendars and giftings.',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1E325A]/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-[1536px] mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="inline-block text-[10px] tracking-[0.5em] text-[#1E325A]/40 uppercase font-normal mb-4"
          >
            Voice of Trust
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="text-4xl md:text-6xl font-normal text-[#1E325A] tracking-tighter"
          >
            Happy Clients
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 rounded-[2.5rem] bg-[#f0f0f0] relative group hover:bg-[#1E325A] transition-all duration-500 cursor-default"
            >
              <div className="absolute top-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 group-hover:text-white transition-colors" />
              </div>
              
              <div className="flex gap-0.5 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-lg text-[#1E325A] font-normal leading-relaxed mb-8 group-hover:text-white transition-colors">
                "{t.text}"
              </p>

              <div className="mt-auto">
                <h4 className="text-base font-normal text-[#1E325A] group-hover:text-white transition-colors">{t.name}</h4>
                <p className="text-[10px] uppercase tracking-widest text-[#1E325A]/40 group-hover:text-white/40 transition-colors mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
