import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { HeartPulse } from 'lucide-react';

export function Scene7() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 2500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-[#0a1628]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={phase >= 1 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="flex items-center gap-4 mb-8"
      >
        <div className="w-16 h-16 rounded-2xl bg-[#14b8a6] flex items-center justify-center shadow-[0_0_40px_rgba(20,184,166,0.3)]">
          <HeartPulse size={32} className="text-white" strokeWidth={2} />
        </div>
        <h1 className="text-[4vw] font-bold text-white tracking-tight">
          Medi<span className="text-[#14b8a6]">AI</span>
        </h1>
      </motion.div>

      <motion.div 
        className="h-[1px] w-[30vw] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"
        initial={{ scaleX: 0 }}
        animate={phase >= 2 ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1 }}
      />

      <motion.div
        className="text-center flex flex-col gap-2"
        initial={{ y: 20, opacity: 0 }}
        animate={phase >= 3 ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-slate-400 font-mono text-sm tracking-widest uppercase">
          Developed For
        </p>
        <p className="text-xl font-medium text-white tracking-wide">
          BITS Pilani WILP
        </p>
        <p className="text-[#14b8a6] font-semibold mt-1">
          CCZG506 Assignment II
        </p>
      </motion.div>
    </motion.div>
  );
}
