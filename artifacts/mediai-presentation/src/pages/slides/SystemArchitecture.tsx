export default function SystemArchitecture() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0d4a6b]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#14b8a6/20,transparent_60%)]" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[30vh] bg-gradient-to-tr from-[#0a2840] to-transparent" />

      <div className="relative z-10 flex flex-col justify-center h-full px-[7vw]">
        <div className="flex items-center gap-[1vw] mb-[2vh]">
          <div className="w-[0.4vw] h-[5vh] bg-[#14b8a6] rounded-full" />
          <span className="font-body text-[1.4vw] text-[#14b8a6] font-semibold tracking-wider uppercase">
            System Architecture
          </span>
        </div>
        <h2 className="font-display text-[4vw] font-black text-white leading-tight tracking-tighter mb-[4vh]">
          API-First Clinical Intelligence Stack
        </h2>

        <div className="flex items-center gap-[2vw]">
          <div className="flex-1 bg-white/10 rounded-xl p-[2vw] border border-white/20">
            <div className="font-body text-[1.3vw] text-[#14b8a6] font-semibold tracking-wider uppercase mb-[1.5vh]">Frontend</div>
            <div className="font-display text-[1.8vw] font-bold text-white mb-[1vh]">React + Vite</div>
            <div className="space-y-[0.8vh]">
              <div className="font-body text-[1.4vw] text-white/70">Dashboard + Analytics</div>
              <div className="font-body text-[1.4vw] text-white/70">Interactive NLP Interfaces</div>
              <div className="font-body text-[1.4vw] text-white/70">RAG Chatbot UI</div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-[1vh]">
            <div className="w-[4vw] h-[0.2vh] bg-[#14b8a6]" />
            <div className="font-body text-[1.2vw] text-[#14b8a6]">REST API</div>
            <div className="w-[4vw] h-[0.2vh] bg-[#14b8a6]" />
          </div>

          <div className="flex-1 bg-white/10 rounded-xl p-[2vw] border border-[#14b8a6]/40">
            <div className="font-body text-[1.3vw] text-[#14b8a6] font-semibold tracking-wider uppercase mb-[1.5vh]">Backend</div>
            <div className="font-display text-[1.8vw] font-bold text-white mb-[1vh]">Node.js + Express 5</div>
            <div className="space-y-[0.8vh]">
              <div className="font-body text-[1.4vw] text-white/70">NLP Inference Engine</div>
              <div className="font-body text-[1.4vw] text-white/70">RAG Retrieval Pipeline</div>
              <div className="font-body text-[1.4vw] text-white/70">OpenAPI + Codegen</div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-[1vh]">
            <div className="w-[4vw] h-[0.2vh] bg-[#14b8a6]" />
            <div className="font-body text-[1.2vw] text-[#14b8a6]">Drizzle ORM</div>
            <div className="w-[4vw] h-[0.2vh] bg-[#14b8a6]" />
          </div>

          <div className="flex-1 bg-white/10 rounded-xl p-[2vw] border border-white/20">
            <div className="font-body text-[1.3vw] text-[#14b8a6] font-semibold tracking-wider uppercase mb-[1.5vh]">Data</div>
            <div className="font-display text-[1.8vw] font-bold text-white mb-[1vh]">PostgreSQL</div>
            <div className="space-y-[0.8vh]">
              <div className="font-body text-[1.4vw] text-white/70">Document Store</div>
              <div className="font-body text-[1.4vw] text-white/70">Chat History</div>
              <div className="font-body text-[1.4vw] text-white/70">Activity Logs</div>
            </div>
          </div>
        </div>

        <div className="mt-[4vh] grid grid-cols-3 gap-[3vw]">
          <div className="flex items-center gap-[1vw]">
            <div className="w-[1vw] h-[1vw] rounded-full bg-[#14b8a6] flex-shrink-0" />
            <span className="font-body text-[1.4vw] text-white/70">TypeScript end-to-end</span>
          </div>
          <div className="flex items-center gap-[1vw]">
            <div className="w-[1vw] h-[1vw] rounded-full bg-[#14b8a6] flex-shrink-0" />
            <span className="font-body text-[1.4vw] text-white/70">OpenAPI contract-first design</span>
          </div>
          <div className="flex items-center gap-[1vw]">
            <div className="w-[1vw] h-[1vw] rounded-full bg-[#14b8a6] flex-shrink-0" />
            <span className="font-body text-[1.4vw] text-white/70">pnpm monorepo structure</span>
          </div>
        </div>
      </div>
    </div>
  );
}
