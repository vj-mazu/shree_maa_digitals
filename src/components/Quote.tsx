import { motion } from 'framer-motion';
import { Quote as QuoteIcon } from 'lucide-react';

const Quote = () => {
  return (
    <section className="py-24 md:py-32 bg-[#f0f0f0] relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1E325A]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1536px] mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-10 shadow-xl shadow-[#1E325A]/5 border border-white"
          >
            <QuoteIcon className="w-6 h-6 text-[#1E325A]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl lg:text-6xl font-normal text-[#1E325A] max-w-5xl leading-[1.1] tracking-tighter mb-12"
          >
            "Every pixel we print is a promise to preserve your legacy with precision and passion."
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="h-px w-20 bg-[#1E325A]/20" />
            <span className="text-[12px] tracking-[0.6em] text-[#1E325A] font-normal uppercase">
              naitionsmooth
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Quote;
