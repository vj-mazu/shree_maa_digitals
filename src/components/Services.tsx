import { motion } from 'framer-motion';
import { 
  BookImage, Camera, Heart, Printer, Gem, Layers3, 
  CalendarDays, Sparkles, Image, Frame, Gift, Briefcase 
} from 'lucide-react';

const services = [
  { icon: BookImage, title: 'Photo Album Printing', desc: 'Premium quality photo albums with professional binding for weddings & events.', tag: 'Signature' },
  { icon: Camera, title: 'Wedding Photography', desc: 'Capture your special moments — candid, traditional & cinematic styles.', tag: 'Popular' },
  { icon: Heart, title: 'Pre-Wedding Shoots', desc: 'Stunning pre-wedding memories at beautiful locations with creative themes.', tag: null },
  { icon: Frame, title: 'Premium Photo Frames', desc: 'Wide range of customized frames — wood, glass, and acrylic options.', tag: 'New' },
  { icon: Printer, title: 'Digital Printing (JRGB)', desc: 'High quality JRGB colour printing using Konica Minolta AccurioPress.', tag: 'Pro' },
  { icon: Gift, title: 'Personalized Gifts', desc: 'Customized mugs, cushions, and stone prints for your loved ones.', tag: null },
  { icon: Gem, title: 'Gold Metallic Prints', desc: 'Luxurious gold metallic finish that adds a premium touch.', tag: null },
  { icon: Layers3, title: '3D & Embossing', desc: 'Add depth and texture with professional 3D and embossing.', tag: null },
  { icon: Briefcase, title: 'Corporate Branding', desc: 'Business cards, letterheads, and corporate gifting solutions.', tag: null },
  { icon: CalendarDays, title: 'Calendar Making', desc: 'Custom calendars — perfect for corporate gifts and personal use.', tag: null },
  { icon: Sparkles, title: 'Velvet & Silkmatti', desc: 'Premium velvet and silkmatti finish for a luxurious feel.', tag: null },
  { icon: Image, title: 'Transparent & Glitter', desc: 'Non-tearable, transparent, and glitter finish options.', tag: null },
];

const Services = () => (
  <section id="services" className="section-padding bg-[#f0f0f0] relative overflow-hidden">
    <div className="max-w-[1536px] mx-auto">
      {/* Header */}
      <div className="text-center mb-16 md:mb-24">
        <motion.span 
          initial={{ opacity: 0, y: 10 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="inline-block text-[10px] tracking-[0.5em] text-[#1E325A]/40 uppercase font-normal mb-4"
        >
          Our Expertise
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.1 }} 
          className="text-4xl md:text-6xl font-normal text-[#1E325A] mb-6 tracking-tighter"
        >
          Complete Studio Solutions
        </motion.h2>
        <motion.div 
          initial={{ scaleX: 0 }} 
          whileInView={{ scaleX: 1 }} 
          viewport={{ once: true }} 
          transition={{ delay: 0.2 }} 
          className="w-16 h-[1px] bg-[#1E325A]/10 mx-auto" 
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        {services.map((s, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, margin: '-50px' }} 
            transition={{ duration: 0.6, delay: i * 0.05 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="group relative bg-white/50 backdrop-blur-xl border border-white/40 rounded-[2rem] p-8 hover:bg-white/80 transition-all duration-500 cursor-pointer shadow-sm hover:shadow-2xl"
          >
            {s.tag && (
              <span className="absolute top-6 right-6 text-[9px] tracking-[0.2em] uppercase font-normal text-[#1E325A]/60 bg-[#1E325A]/5 px-3 py-1 rounded-full border border-[#1E325A]/10">
                {s.tag}
              </span>
            )}
            <div className="w-14 h-14 rounded-2xl bg-[#1E325A] flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-500 shadow-xl shadow-[#1E325A]/20">
              <s.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-normal text-[#1E325A] mb-3 group-hover:translate-x-1 transition-transform duration-300">
              {s.title}
            </h3>
            <p className="text-sm text-[#5E6470] opacity-80 leading-relaxed font-normal mb-6">
              {s.desc}
            </p>
            <div className="pt-4 border-t border-[#1E325A]/5">
              <span className="text-[10px] tracking-widest text-[#1E325A]/30 uppercase font-normal group-hover:text-[#1E325A]/60 transition-colors">
                Learn More
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
