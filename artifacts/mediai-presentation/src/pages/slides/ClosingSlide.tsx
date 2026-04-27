const base = import.meta.env.BASE_URL;

export default function ClosingSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <img
        src={`${base}hero-bg.png`}
        crossOrigin="anonymous"
        alt="Healthcare AI background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d4a6b]/95 via-[#0d4a6b]/80 to-[#0d4a6b]/60" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-[15vw]">
        <div className="mb-[3vh]">
          <div className="h-[0.2vh] w-[8vw] bg-[#14b8a6] mx-auto mb-[3vh]" />
        </div>
        <h1 className="font-display text-[6vw] font-black text-white tracking-tighter mb-[2vh]">
          MediAI
        </h1>
        <p className="font-body text-[2vw] text-[#14b8a6] font-semibold mb-[3vh]">
          API-Driven Healthcare Intelligence
        </p>
        <p className="font-body text-[1.6vw] text-white/70 max-w-[55vw] leading-relaxed mb-[5vh]">
          Transforming unstructured clinical data into actionable intelligence through NLP, fine-tuning, and retrieval-augmented generation.
        </p>

        <div className="grid grid-cols-3 gap-[4vw] mb-[5vh]">
          <div className="text-center">
            <div className="font-display text-[2.5vw] font-bold text-[#14b8a6]">3 Sub-tasks</div>
            <div className="font-body text-[1.4vw] text-white/60">NLP Pipeline</div>
          </div>
          <div className="text-center">
            <div className="font-display text-[2.5vw] font-bold text-[#14b8a6]">RAG Chatbot</div>
            <div className="font-body text-[1.4vw] text-white/60">Document Q&A</div>
          </div>
          <div className="text-center">
            <div className="font-display text-[2.5vw] font-bold text-[#14b8a6]">Fine-Tuned</div>
            <div className="font-body text-[1.4vw] text-white/60">Clinical Models</div>
          </div>
        </div>

        <div className="h-[0.2vh] w-[8vw] bg-[#14b8a6] mx-auto mb-[3vh]" />
        <span className="font-body text-[1.5vw] text-white/50 tracking-widest uppercase">
          CCZG506 — API-Driven Cloud Native Solutions — Assignment II
        </span>
      </div>
    </div>
  );
}
