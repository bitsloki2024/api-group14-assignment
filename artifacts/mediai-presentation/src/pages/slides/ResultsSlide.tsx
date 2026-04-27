export default function ResultsSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0a2840]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d4a6b] to-[#0a2840]" />
      <div className="absolute top-[5vh] right-[5vw] w-[20vw] h-[20vw] rounded-full bg-[#14b8a6]/10" />

      <div className="relative z-10 h-full flex flex-col justify-center px-[7vw]">
        <div className="flex items-center gap-[1vw] mb-[2vh]">
          <div className="w-[0.4vw] h-[5vh] bg-[#14b8a6] rounded-full" />
          <span className="font-body text-[1.4vw] text-[#14b8a6] font-semibold tracking-wider uppercase">
            Results and Evaluation
          </span>
        </div>
        <h2 className="font-display text-[4vw] font-black text-white leading-tight tracking-tighter mb-[5vh]">
          Clinical Performance Metrics
        </h2>

        <div className="grid grid-cols-4 gap-[2vw] mb-[5vh]">
          <div className="text-center">
            <div className="font-display text-[5.5vw] font-black text-[#14b8a6]">87%</div>
            <div className="font-body text-[1.5vw] text-white font-semibold">QA Accuracy</div>
            <div className="font-body text-[1.3vw] text-white/50">vs USMLE benchmark</div>
          </div>
          <div className="text-center">
            <div className="font-display text-[5.5vw] font-black text-[#14b8a6]">78%</div>
            <div className="font-body text-[1.5vw] text-white font-semibold">Text Reduction</div>
            <div className="font-body text-[1.3vw] text-white/50">clinical note compression</div>
          </div>
          <div className="text-center">
            <div className="font-display text-[5.5vw] font-black text-[#14b8a6]">0.42</div>
            <div className="font-body text-[1.5vw] text-white font-semibold">ROUGE-L Score</div>
            <div className="font-body text-[1.3vw] text-white/50">summarization quality</div>
          </div>
          <div className="text-center">
            <div className="font-display text-[5.5vw] font-black text-[#14b8a6]">F1:0.87</div>
            <div className="font-body text-[1.5vw] text-white font-semibold">Sentiment F1</div>
            <div className="font-body text-[1.3vw] text-white/50">4-class clinical detection</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-[2vw]">
          <div className="bg-white/10 rounded-lg p-[2vw] border border-white/20">
            <div className="font-display text-[1.8vw] font-bold text-white mb-[1vh]">NLP Sub-tasks</div>
            <div className="font-body text-[1.4vw] text-white/70">All three sub-tasks functional and serving real-time responses via REST API with sub-500ms latency</div>
          </div>
          <div className="bg-white/10 rounded-lg p-[2vw] border border-[#14b8a6]/40">
            <div className="font-display text-[1.8vw] font-bold text-white mb-[1vh]">RAG Pipeline</div>
            <div className="font-body text-[1.4vw] text-white/70">3 medical documents indexed, semantic retrieval with top-3 chunk selection and source attribution</div>
          </div>
          <div className="bg-white/10 rounded-lg p-[2vw] border border-white/20">
            <div className="font-display text-[1.8vw] font-bold text-white mb-[1vh]">Interactive Demo</div>
            <div className="font-body text-[1.4vw] text-white/70">Full-stack application with dashboard analytics, real-time AI inference, and persistent chat history</div>
          </div>
        </div>
      </div>
    </div>
  );
}
