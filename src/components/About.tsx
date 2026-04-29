import { motion } from 'framer-motion';
import { Award, Cpu, MapPin, Clock } from 'lucide-react';

const highlights = [
  { icon: Award, title: '10+ Years', desc: 'Serving Raichur with quality printing' },
  { icon: Cpu, title: 'Pro Equipment', desc: 'Konica Minolta AccurioPress' },
  { icon: MapPin, title: 'Easy Access', desc: 'Opp. R.K. Colour Lab, Bresthawar Pet' },
  { icon: Clock, title: 'Quick Turnaround', desc: 'Fast delivery on all orders' },
];

const About = () => (
  <section id="about" className="section-padding bg-white/30 relative overflow-hidden">
    <div className="max-w-[1536px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Image */}
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }} className="relative">
          <div className="relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border border-white/40">
            <img src="/images/gallery-3.jpeg" alt="SHREE MAA Digi Press Storefront" className="w-full h-72 sm:h-80 lg:h-[440px] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(30,50,90,0.2)] to-transparent" />
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.5 }}
            className="absolute -bottom-5 -right-3 sm:right-6 bg-white/60 backdrop-blur-xl border border-white/40 rounded-[1.2rem] md:rounded-[1.5rem] p-4 md:p-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[rgba(30,50,90,0.08)] flex items-center justify-center border border-[rgba(30,50,90,0.1)]">
                <span className="text-lg font-normal text-[rgba(30,50,90,0.8)]">SM</span>
              </div>
              <div>
                <p className="text-[rgba(30,50,90,0.9)] font-normal text-sm">Trusted Since 2014</p>
                <p className="text-[rgba(30,50,90,0.5)] text-xs font-normal">Raichur, Karnataka</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Content */}
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
          <span className="inline-block text-[11px] tracking-[0.3em] text-[rgba(30,50,90,0.6)] uppercase font-normal mb-4">About Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#5E6470] mb-5 leading-tight tracking-tight">
            Crafting Memories<br />Since 2014
          </h2>
          <p className="text-sm md:text-base text-[#5E6470] opacity-75 leading-relaxed font-normal mb-3">
            SHREE MAA Digi Press is Raichur's trusted digital printing studio, specialising in high quality photo albums, wedding photography, and premium printing services.
          </p>
          <p className="text-sm md:text-base text-[#5E6470] opacity-75 leading-relaxed font-normal mb-8">
            Our studio is equipped with the Konica Minolta AccurioPress, ensuring professional-grade results. From gold metallic prints to velvet finishes — we bring your vision to life.
          </p>

          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {highlights.map((h, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.08 }}
                className="bg-white/40 backdrop-blur-md border border-white/50 rounded-[1rem] md:rounded-[1.2rem] p-4 group hover:bg-white/60 transition-colors duration-300">
                <h.icon className="w-5 h-5 text-[rgba(30,50,90,0.5)] mb-2" />
                <p className="text-sm font-normal text-[rgba(30,50,90,0.9)]">{h.title}</p>
                <p className="text-[11px] text-[rgba(30,50,90,0.5)] mt-0.5 font-normal">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
