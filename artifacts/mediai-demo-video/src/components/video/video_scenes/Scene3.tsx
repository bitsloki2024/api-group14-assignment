import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Activity, Users, FileCheck2, TrendingUp } from 'lucide-react';

export function Scene3() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 800),
      setTimeout(() => setPhase(3), 1500),
      setTimeout(() => setPhase(4), 2200),
      setTimeout(() => setPhase(5), 4800),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  const stats = [
    { title: "Total Patients", value: "8,429", icon: <Users size={24} className="text-[#14b8a6]" />, color: "border-[#14b8a6]/30", trend: "+12%" },
    { title: "Notes Processed", value: "142.5K", icon: <FileCheck2 size={24} className="text-[#3b82f6]" />, color: "border-[#3b82f6]/30", trend: "+24%" },
    { title: "Avg Sentiment", value: "Positive", icon: <Activity size={24} className="text-[#10b981]" />, color: "border-[#10b981]/30", trend: "0.85" },
    { title: "AI Accuracy", value: "96.4%", icon: <TrendingUp size={24} className="text-[#8b5cf6]" />, color: "border-[#8b5cf6]/30", trend: "+2.1%" }
  ];

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center z-10 px-24 pt-12"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="w-full text-center mb-12"
        initial={{ y: -30, opacity: 0 }}
        animate={phase >= 1 ? { y: 0, opacity: 1 } : { y: -30, opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-[3vw] font-bold mb-2">Centralized Intelligence</h2>
        <p className="text-xl text-slate-400">Real-time NLP analytics dashboard</p>
      </motion.div>

      <div className="w-full grid grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 300, damping: 24, delay: i * 0.1 }}
            className={`bg-[#0a1628]/80 backdrop-blur-md border ${stat.color} p-6 rounded-2xl flex flex-col relative overflow-hidden`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-[#112238] rounded-xl">{stat.icon}</div>
              <span className="text-sm font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">{stat.trend}</span>
            </div>
            <div className="text-slate-400 text-sm mb-1">{stat.title}</div>
            <div className="text-3xl font-bold">{stat.value}</div>
            
            {/* Decorative background shape */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
          </motion.div>
        ))}
      </div>

      <div className="w-full grid grid-cols-3 gap-6 h-[40vh]">
        <motion.div 
          className="col-span-2 bg-[#0a1628]/80 backdrop-blur-md border border-white/5 rounded-2xl p-6 flex flex-col"
          initial={{ opacity: 0, x: -40 }}
          animate={phase >= 3 ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-lg font-semibold mb-6">Processing Volume</div>
          <div className="flex-1 w-full flex items-end gap-2 px-4">
            {/* Fake chart bars */}
            {[40, 65, 45, 80, 55, 90, 75, 100, 85, 60, 70, 95].map((h, i) => (
              <motion.div 
                key={i}
                className="flex-1 bg-gradient-to-t from-[#0d4a6b] to-[#14b8a6] rounded-t-sm"
                initial={{ height: 0 }}
                animate={phase >= 4 ? { height: `${h}%` } : { height: 0 }}
                transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
              />
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          className="col-span-1 bg-[#0a1628]/80 backdrop-blur-md border border-white/5 rounded-2xl p-6"
          initial={{ opacity: 0, x: 40 }}
          animate={phase >= 3 ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-lg font-semibold mb-6">Recent Activity</div>
          <div className="space-y-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-[#14b8a6]" />
                <div className="flex-1">
                  <div className="h-4 bg-white/10 rounded w-full mb-2" />
                  <div className="h-3 bg-white/5 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

    </motion.div>
  );
}
