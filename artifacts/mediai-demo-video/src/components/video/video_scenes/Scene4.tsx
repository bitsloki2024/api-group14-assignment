import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { FileText, MessageSquare, Brain } from 'lucide-react';

export function Scene4() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 3000),
      setTimeout(() => setPhase(4), 4500),
      setTimeout(() => setPhase(5), 6500),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  const tasks = [
    {
      id: 1,
      title: "Clinical Summarization",
      icon: <FileText className="text-[#3b82f6]" size={32} />,
      color: "bg-[#3b82f6]",
      input: "Patient presented with acute chest pain, radiating to left arm. ECG shows ST elevation in leads V1-V4. Troponin elevated at 2.4 ng/mL...",
      output: "Acute Anterior STEMI. High troponin. Immediate intervention required.",
      showPhase: 2
    },
    {
      id: 2,
      title: "Sentiment Analysis",
      icon: <MessageSquare className="text-[#10b981]" size={32} />,
      color: "bg-[#10b981]",
      input: "The nursing staff was incredibly attentive, but the wait time in the ER was completely unacceptable. I waited 4 hours.",
      output: "Sentiment: MIXED (Positive: Staff Care, Negative: Wait Time)",
      showPhase: 3
    },
    {
      id: 3,
      title: "Medical Q&A",
      icon: <Brain className="text-[#8b5cf6]" size={32} />,
      color: "bg-[#8b5cf6]",
      input: "What is the recommended dosage for Apixaban in a patient with normal renal function post-ACS?",
      output: "Standard dose: 5 mg orally twice daily. (Source: ACS Guidelines 2023)",
      showPhase: 4
    }
  ];

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center z-10 px-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="w-full text-center mb-12"
        initial={{ y: -30, opacity: 0 }}
        animate={phase >= 1 ? { y: 0, opacity: 1 } : { y: -30, opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-[3.5vw] font-bold mb-2">Core NLP Capabilities</h2>
        <p className="text-xl text-slate-400">Powered by advanced language models</p>
      </motion.div>

      <div className="w-full flex gap-6">
        {tasks.map((task, i) => (
          <motion.div
            key={task.id}
            className="flex-1 bg-[#112238] border border-white/10 rounded-2xl p-8 flex flex-col relative overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            animate={phase >= task.showPhase ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className={`p-4 rounded-xl bg-white/5`}>
                {task.icon}
              </div>
              <h3 className="text-xl font-bold">{task.title}</h3>
            </div>

            <div className="flex-1 flex flex-col gap-6">
              <div className="bg-[#0a1628] rounded-xl p-4 border border-white/5">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-2 font-mono">Input</div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  "{task.input}"
                </p>
              </div>

              <motion.div 
                className="flex justify-center"
                initial={{ opacity: 0, scale: 0 }}
                animate={phase >= task.showPhase ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ delay: 0.4, type: "spring" }}
              >
                <div className={`w-8 h-8 rounded-full ${task.color} flex items-center justify-center`}>
                  <div className="w-1 h-3 bg-white rounded-full" />
                </div>
              </motion.div>

              <motion.div 
                className="bg-[#0a1628] rounded-xl p-4 border border-white/5 relative overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={phase >= task.showPhase ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                transition={{ delay: 0.6, duration: 0.4 }}
              >
                <div className={`absolute top-0 left-0 w-1 h-full ${task.color}`} />
                <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-2 font-mono ml-2">AI Output</div>
                <p className="text-sm text-white font-medium ml-2">
                  {task.output}
                </p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
