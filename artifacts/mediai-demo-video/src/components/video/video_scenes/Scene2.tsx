import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FileText, Activity, Database } from 'lucide-react';

export function Scene2() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 1000),
      setTimeout(() => setPhase(3), 2000),
      setTimeout(() => setPhase(4), 3800),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center z-10"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex w-full max-w-[80vw] gap-12 items-center">
        
        {/* Left: Text */}
        <div className="flex-1">
          <motion.div
            initial={{ width: 0 }}
            animate={phase >= 1 ? { width: 80 } : { width: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-1 bg-[#ef4444] mb-8"
          />
          
          <motion.h2 
            className="text-[4vw] font-bold leading-tight mb-6"
            initial={{ opacity: 0, x: -30 }}
            animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
          >
            The Crisis of <br/>
            <span className="text-[#a0aec0]">Unstructured Data</span>
          </motion.h2>
          
          <motion.p
            className="text-[1.5vw] text-slate-400 max-w-lg"
            initial={{ opacity: 0 }}
            animate={phase >= 2 ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            80% of healthcare data is trapped in clinical notes, discharge summaries, and PDFs.
          </motion.p>
        </div>

        {/* Right: Visuals */}
        <div className="flex-1 relative h-[30vw]">
          <motion.div 
            className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
            animate={phase >= 2 ? { opacity: 1, scale: 1, rotateY: 0 } : { opacity: 0, scale: 0.8, rotateY: -20 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            style={{ perspective: 1000 }}
          >
            <img 
              src={`${import.meta.env.BASE_URL}images/problem-data.png`} 
              className="w-full h-full object-cover mix-blend-screen opacity-80"
              alt="Unstructured data"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628] to-transparent" />
          </motion.div>

          {/* Floating UI Elements */}
          <motion.div 
            className="absolute -top-8 -left-8 bg-[#112238] border border-white/10 p-4 rounded-xl shadow-xl flex items-center gap-4"
            initial={{ opacity: 0, y: 20, x: -20 }}
            animate={phase >= 3 ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y: 20, x: -20 }}
            transition={{ type: "spring", delay: 0.1 }}
          >
            <div className="w-12 h-12 rounded-full bg-[#0d4a6b] flex items-center justify-center">
              <FileText className="text-[#14b8a6]" />
            </div>
            <div>
              <div className="text-sm text-slate-400">Clinical Notes</div>
              <div className="font-bold text-xl">1.2M+</div>
            </div>
          </motion.div>

          <motion.div 
            className="absolute -bottom-8 -right-8 bg-[#112238] border border-white/10 p-4 rounded-xl shadow-xl flex items-center gap-4"
            initial={{ opacity: 0, y: -20, x: 20 }}
            animate={phase >= 3 ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y: -20, x: 20 }}
            transition={{ type: "spring", delay: 0.3 }}
          >
            <div className="w-12 h-12 rounded-full bg-[#0d4a6b] flex items-center justify-center">
              <Activity className="text-[#ef4444]" />
            </div>
            <div>
              <div className="text-sm text-slate-400">Patient Vitals</div>
              <div className="font-bold text-xl">Unstructured</div>
            </div>
          </motion.div>
        </div>

      </div>
    </motion.div>
  );
}
