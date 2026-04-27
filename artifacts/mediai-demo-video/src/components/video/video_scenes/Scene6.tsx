import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Scene6() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 3500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center z-10 bg-[#0a1628]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1 }}
    >
      {/* Neural Brain Image */}
      <motion.div 
        className="absolute inset-0 w-full h-full opacity-60"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 5, ease: "easeOut" }}
      >
        <img 
          src={`${import.meta.env.BASE_URL}images/ai-brain.png`} 
          className="w-full h-full object-cover mix-blend-screen"
          alt="AI Brain"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/50 via-transparent to-[#0a1628]" />
      </motion.div>

      <div className="relative z-10 text-center">
        <motion.h2 
          className="text-[5vw] font-bold text-white mb-6 leading-none"
          initial={{ y: 30, opacity: 0 }}
          animate={phase >= 1 ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          Domain-Adapted Models
        </motion.h2>
        
        <motion.p
          className="text-[1.8vw] text-teal-300 max-w-3xl mx-auto font-light tracking-wide"
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={phase >= 2 ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 1 }}
        >
          Fine-tuned on vast clinical datasets to understand medical terminology, abbreviations, and context with expert-level precision.
        </motion.p>
      </div>

      {/* Floating data nodes */}
      {phase >= 2 && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#14b8a6] rounded-full blur-[1px]"
              initial={{ 
                x: `${Math.random() * 100}vw`, 
                y: "100vh",
                opacity: 0
              }}
              animate={{ 
                y: "-10vh",
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 2 + Math.random() * 3,
                delay: Math.random() * 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
