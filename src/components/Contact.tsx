import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Mail, ArrowUpRight } from 'lucide-react';

const contactCards = [
  { icon: Phone, title: 'Call Us', subtitle: '+91 6361000941', href: 'tel:6361000941', bgClass: 'bg-white/50 border-white/50 hover:bg-white/70', iconClass: 'text-[rgba(30,50,90,0.7)]' },
  { icon: MessageCircle, title: 'WhatsApp', subtitle: 'Chat with us instantly', href: 'https://wa.me/916361000941', bgClass: 'bg-[#25D366]/8 border-[#25D366]/15 hover:bg-[#25D366]/15', iconClass: 'text-[#25D366]' },
  { icon: MapPin, title: 'Get Directions', subtitle: 'Bangi Kunta, Raichur', href: 'https://maps.app.goo.gl/ToNVoM7gEqhmScqR6', bgClass: 'bg-blue-50/60 border-blue-200/30 hover:bg-blue-50/90', iconClass: 'text-blue-500/70' },
  { icon: Mail, title: 'Email Us', subtitle: 'shreemaadigipress2511@gmail.com', href: 'mailto:shreemaadigipress2511@gmail.com', bgClass: 'bg-white/50 border-white/50 hover:bg-white/70', iconClass: 'text-[rgba(30,50,90,0.6)]' },
];

const Contact = () => (
  <section id="contact" className="section-padding bg-[#f0f0f0] relative overflow-hidden">
    <div className="max-w-[1536px] mx-auto">
      <div className="text-center mb-14 md:mb-18">
        <motion.span initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-block text-[11px] tracking-[0.3em] text-[rgba(30,50,90,0.6)] uppercase font-normal mb-4">Get In Touch</motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-[#5E6470] mb-3 tracking-tight">Contact Us</motion.h2>
        <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="w-12 h-[1.5px] bg-[rgba(30,50,90,0.2)] mx-auto mb-5" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-12">
        {contactCards.map((card, i) => (
          <motion.a key={i} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`group relative rounded-[1.2rem] md:rounded-[1.5rem] p-5 md:p-6 border backdrop-blur-md transition-all duration-500 cursor-pointer ${card.bgClass}`}>
            <div className="flex items-start justify-between mb-4">
              <card.icon className={`w-6 h-6 ${card.iconClass}`} />
              <ArrowUpRight className={`w-4 h-4 ${card.iconClass} opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0`} />
            </div>
            <h3 className="text-[15px] font-normal text-[rgba(30,50,90,0.9)] mb-1">{card.title}</h3>
            <p className="text-[12px] text-[rgba(30,50,90,0.5)] break-all font-normal">{card.subtitle}</p>
          </motion.a>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
        className="bg-white/40 backdrop-blur-xl border border-white/50 rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl md:text-2xl font-normal text-[rgba(30,50,90,0.9)] mb-4 tracking-tight">Visit Our Studio</h3>
            <p className="text-sm text-[#5E6470] opacity-75 leading-relaxed mb-2 font-normal">
              <span className="text-[rgba(30,50,90,0.85)]">SHREE MAA Digi Press</span><br />
              Opp. R.K. Colour Lab, Bresthawar Pet,<br />
              Bangi Kunta, Raichur, Karnataka 584101
            </p>
            <p className="text-sm text-[#5E6470] opacity-75 mt-4 font-normal">
              <span className="text-[rgba(30,50,90,0.85)]">Other Numbers:</span><br />
              98862 94833 &nbsp;|&nbsp; 9900750330 &nbsp;|&nbsp; 6361000941
            </p>
          </div>
          <div className="rounded-[1rem] md:rounded-[1.5rem] overflow-hidden h-52 md:h-64 border border-white/40">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3839.0!2d76.56!3d16.20!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDEyJzAwLjAiTiA3NsKwMzMnMzYuMCJF!5e0!3m2!1sen!2sin!4v1" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="SHREE MAA Digi Press Location" />
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Contact;
