import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { HeartPulse } from 'lucide-react';

export function Scene1() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1200),
      setTimeout(() => setPhase(3), 2000),
      setTimeout(() => setPhase(4), 3800),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center z-10"
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="text-center flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, rotate: -45, opacity: 0 }}
          animate={phase >= 1 ? { scale: 1, rotate: 0, opacity: 1 } : { scale: 0, rotate: -45, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-[#0d4a6b] to-[#14b8a6] flex items-center justify-center mb-8 shadow-[0_0_80px_rgba(20,184,166,0.4)]"
        >
          <HeartPulse size={64} className="text-white" strokeWidth={1.5} />
        </motion.div>

        <motion.h1 
          className="text-[6vw] font-bold tracking-tight text-white leading-tight"
          initial={{ y: 40, opacity: 0 }}
          animate={phase >= 2 ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Medi<span className="text-[#14b8a6]">AI</span>
        </motion.h1>

        <motion.div 
          className="h-[2px] bg-gradient-to-r from-transparent via-[#14b8a6] to-transparent mt-8 mb-8 origin-center"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={phase >= 3 ? { scaleX: 1, opacity: 0.5 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          style={{ width: "40vw" }}
        />

        <motion.h2
          className="text-[2.5vw] font-medium text-slate-300 tracking-wide"
          initial={{ y: 20, opacity: 0, filter: "blur(10px)" }}
          animate={phase >= 3 ? { y: 0, opacity: 1, filter: "blur(0px)" } : { y: 20, opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Healthcare Intelligence. <span className="text-white font-semibold">Reimagined.</span>
        </motion.h2>
      </div>
    </motion.div>
  );
}
