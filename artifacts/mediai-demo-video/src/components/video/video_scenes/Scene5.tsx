import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, Database, Bot, User, Brain, FileText } from 'lucide-react';

export function Scene5() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1200),
      setTimeout(() => setPhase(3), 2500),
      setTimeout(() => setPhase(4), 3500),
      setTimeout(() => setPhase(5), 4500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center z-10 px-24"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-full flex gap-16 items-center">
        
        {/* Left: Chat UI */}
        <div className="flex-[1.2] bg-[#112238] rounded-3xl border border-white/10 shadow-2xl overflow-hidden h-[70vh] flex flex-col">
          <div className="p-6 border-b border-white/5 bg-[#0a1628]/50 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#0d4a6b] to-[#14b8a6] flex items-center justify-center">
              <Bot size={24} className="text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg">MediAI Assistant</h3>
              <p className="text-xs text-[#14b8a6]">RAG-powered • Grounded in KB</p>
            </div>
          </div>
          
          <div className="flex-1 p-6 flex flex-col gap-6 overflow-hidden">
            {/* User Message */}
            <motion.div 
              className="flex gap-4 self-end flex-row-reverse max-w-[80%]"
              initial={{ opacity: 0, y: 20 }}
              animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            >
              <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
                <User size={16} />
              </div>
              <div className="bg-[#0d4a6b] p-4 rounded-2xl rounded-tr-sm">
                <p className="text-sm">What are the contraindications for Medication X based on the new hospital formulary guidelines?</p>
              </div>
            </motion.div>

            {/* AI Retrieval Phase */}
            {phase >= 2 && phase < 4 && (
              <motion.div 
                className="flex gap-4 max-w-[80%]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0d4a6b] to-[#14b8a6] flex items-center justify-center shrink-0">
                  <Bot size={16} />
                </div>
                <div className="bg-[#0a1628] p-4 rounded-2xl rounded-tl-sm border border-white/5 flex items-center gap-3 text-sm text-slate-400">
                  <Search size={14} className="animate-spin" />
                  Searching Knowledge Base: "Medication X contraindications"
                </div>
              </motion.div>
            )}

            {/* AI Final Answer */}
            {phase >= 4 && (
              <motion.div 
                className="flex gap-4 max-w-[80%]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0d4a6b] to-[#14b8a6] flex items-center justify-center shrink-0">
                  <Bot size={16} />
                </div>
                <div className="bg-[#0a1628] p-4 rounded-2xl rounded-tl-sm border border-[#14b8a6]/30">
                  <p className="text-sm mb-3">According to the updated hospital formulary (Doc ID: HF-2023-V2), Medication X is contraindicated in patients with:</p>
                  <ul className="text-sm list-disc pl-4 space-y-1 mb-3 text-slate-300">
                    <li>Severe hepatic impairment (CrCl &lt; 30 mL/min)</li>
                    <li>Active pathological bleeding</li>
                    <li>Concomitant use with strong CYP3A4 inhibitors</li>
                  </ul>
                  <div className="text-xs text-[#14b8a6] flex items-center gap-1 mt-2 p-2 bg-[#14b8a6]/10 rounded">
                    <FileText size={12} /> Source: Hospital Formulary Guidelines 2023.pdf, Page 42
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right: RAG Architecture Visualization */}
        <div className="flex-1 flex flex-col gap-8 relative">
          <h2 className="text-[3vw] font-bold leading-tight">Retrieval-Augmented Generation</h2>
          <p className="text-xl text-slate-400">Answers grounded exclusively in your trusted medical documents, eliminating hallucinations.</p>
          
          <div className="relative h-64 mt-8">
            <motion.div 
              className="absolute top-1/2 left-0 -translate-y-1/2 w-24 h-24 bg-[#112238] rounded-xl border border-white/20 flex flex-col items-center justify-center z-10"
              animate={{ 
                borderColor: phase >= 2 ? "rgba(20,184,166,0.8)" : "rgba(255,255,255,0.2)",
                boxShadow: phase >= 2 ? "0 0 30px rgba(20,184,166,0.3)" : "none"
              }}
            >
              <Database size={32} className={phase >= 2 ? "text-[#14b8a6]" : "text-slate-500"} />
              <span className="text-xs mt-2 font-mono">Vector DB</span>
            </motion.div>

            <motion.div 
              className="absolute top-1/2 right-0 -translate-y-1/2 w-24 h-24 bg-[#112238] rounded-xl border border-white/20 flex flex-col items-center justify-center z-10"
              animate={{ 
                borderColor: phase >= 3 ? "rgba(139,92,246,0.8)" : "rgba(255,255,255,0.2)",
                boxShadow: phase >= 3 ? "0 0 30px rgba(139,92,246,0.3)" : "none"
              }}
            >
              <Brain size={32} className={phase >= 3 ? "text-[#8b5cf6]" : "text-slate-500"} />
              <span className="text-xs mt-2 font-mono">LLM</span>
            </motion.div>

            {/* Connecting Line & Particles */}
            <div className="absolute top-1/2 left-24 right-24 h-[2px] bg-white/10 -translate-y-1/2" />
            
            {phase >= 2 && phase < 4 && (
              <motion.div 
                className="absolute top-1/2 left-24 w-4 h-4 bg-[#14b8a6] rounded-full blur-[2px] -translate-y-1/2"
                animate={{ left: "calc(100% - 6rem)" }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
            {phase >= 3 && (
              <motion.div 
                className="absolute top-1/2 right-24 w-4 h-4 bg-[#8b5cf6] rounded-full blur-[2px] -translate-y-1/2"
                animate={{ left: "6rem" }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
