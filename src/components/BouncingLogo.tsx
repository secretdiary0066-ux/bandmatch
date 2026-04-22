import { motion } from "motion/react";
import { Music2 } from "lucide-react";

export function BouncingLogo() {
  return (
    <motion.div
      initial={{ scale: 0.8, rotate: -5 }}
      animate={{ 
        scale: [1, 1.1, 1],
        rotate: [-5, 5, -5]
      }}
      transition={{ 
        duration: 2, 
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
      className="flex items-center justify-center gap-3 mb-8"
    >
      <div className="bg-[#1A1A1A] p-4 rounded-xl border-2 border-[#CFFF04] neon-glow">
        <Music2 size={48} className="text-[#CFFF04]" />
      </div>
      <h1 className="text-3xl md:text-5xl font-display text-white tracking-widest slant">
        BAND<span className="text-[#CFFF04]"> MATCH!</span>
      </h1>
    </motion.div>
  );
}
