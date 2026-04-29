import { motion } from 'framer-motion';

const keywords = [
  'Digital Printing', 'Wedding Albums', 'Photo Frames', 'E-Albums', 
  'JRGB Colors', 'Corporate Gifts', 'Studio Shoots', 'Cinematic Edits'
];

const Marquee = () => {
  return (
    <div className="py-12 bg-[#1E325A] overflow-hidden whitespace-nowrap">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex gap-20 items-center"
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-20 items-center">
            {keywords.map((word, idx) => (
              <div key={idx} className="flex items-center gap-6">
                <span className="text-3xl md:text-5xl font-normal text-white/20 tracking-tighter uppercase">{word}</span>
                <div className="w-2 h-2 rounded-full bg-[#25D366]/40" />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
