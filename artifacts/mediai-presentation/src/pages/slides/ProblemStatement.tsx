export default function ProblemStatement() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f0f7fa]">
      <div className="absolute top-0 right-0 w-[45vw] h-full bg-gradient-to-bl from-[#e0eef7] to-transparent" />
      <div className="absolute bottom-[0] right-0 w-[35vw] h-[35vh] rounded-tl-full bg-[#14b8a6]/10" />

      <div className="relative z-10 flex flex-col justify-center h-full px-[8vw]">
        <div className="flex items-center gap-[1vw] mb-[2vh]">
          <div className="w-[0.4vw] h-[5vh] bg-[#0d4a6b] rounded-full" />
          <span className="font-body text-[1.4vw] text-[#4a7c9b] font-semibold tracking-wider uppercase">
            Problem Statement
          </span>
        </div>
        <h2 className="font-display text-[4.5vw] font-black text-[#0d4a6b] leading-tight tracking-tighter mb-[5vh]">
          Healthcare Data<br />Remains Unstructured
        </h2>

        <div className="grid grid-cols-3 gap-[3vw]">
          <div className="bg-white border-t-[0.5vh] border-[#0d4a6b] rounded-lg p-[2.5vw] shadow-sm">
            <div className="font-display text-[4vw] font-black text-[#0d4a6b] mb-[1vh]">80%</div>
            <div className="font-body text-[1.6vw] text-[#0a2840] font-semibold mb-[1vh]">Unstructured Data</div>
            <div className="font-body text-[1.4vw] text-[#4a7c9b] leading-relaxed">Clinical notes, reports, and records go unanalyzed</div>
          </div>
          <div className="bg-white border-t-[0.5vh] border-[#14b8a6] rounded-lg p-[2.5vw] shadow-sm">
            <div className="font-display text-[4vw] font-black text-[#14b8a6] mb-[1vh]">4.8h</div>
            <div className="font-body text-[1.6vw] text-[#0a2840] font-semibold mb-[1vh]">Daily Documentation</div>
            <div className="font-body text-[1.4vw] text-[#4a7c9b] leading-relaxed">Physicians spend hours on administrative tasks</div>
          </div>
          <div className="bg-white border-t-[0.5vh] border-[#0d4a6b] rounded-lg p-[2.5vw] shadow-sm">
            <div className="font-display text-[4vw] font-black text-[#0d4a6b] mb-[1vh]">$8.3B</div>
            <div className="font-body text-[1.6vw] text-[#0a2840] font-semibold mb-[1vh]">Annual Waste</div>
            <div className="font-body text-[1.4vw] text-[#4a7c9b] leading-relaxed">Due to redundant or delayed clinical information</div>
          </div>
        </div>

        <p className="font-body text-[1.6vw] text-[#4a7c9b] mt-[4vh] max-w-[65vw] leading-relaxed">
          AI-powered NLP can transform unstructured clinical text into actionable insights — enabling faster decisions and better patient outcomes.
        </p>
      </div>
    </div>
  );
}
