export default function RAGComponent() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0d4a6b]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a2840] via-[#0d4a6b] to-[#0d4a6b]" />
      <div className="absolute top-[10vh] right-[5vw] w-[30vw] h-[50vh] bg-[#14b8a6]/5 rounded-full blur-3xl" />

      <div className="relative z-10 h-full flex flex-col justify-center px-[7vw]">
        <div className="flex items-center gap-[1vw] mb-[2vh]">
          <div className="w-[0.4vw] h-[5vh] bg-[#14b8a6] rounded-full" />
          <span className="font-body text-[1.4vw] text-[#14b8a6] font-semibold tracking-wider uppercase">
            RAG Component — Part III
          </span>
        </div>
        <h2 className="font-display text-[4vw] font-black text-white leading-tight tracking-tighter mb-[4vh]">
          Retrieval-Augmented Generation
        </h2>

        <div className="grid grid-cols-2 gap-[4vw]">
          <div>
            <div className="space-y-[2vh]">
              <div className="flex items-start gap-[2vw]">
                <div className="flex-shrink-0 w-[4vh] h-[4vh] rounded-full bg-[#14b8a6] flex items-center justify-center text-[1.6vw] font-black text-[#0d4a6b] font-display">1</div>
                <div>
                  <div className="font-display text-[1.8vw] font-bold text-white">Document Ingestion</div>
                  <div className="font-body text-[1.4vw] text-white/60 leading-relaxed">Clinical guidelines, research papers, and manuals uploaded to knowledge base. Text chunked into 200-word segments for retrieval.</div>
                </div>
              </div>
              <div className="flex items-start gap-[2vw]">
                <div className="flex-shrink-0 w-[4vh] h-[4vh] rounded-full bg-[#14b8a6] flex items-center justify-center text-[1.6vw] font-black text-[#0d4a6b] font-display">2</div>
                <div>
                  <div className="font-display text-[1.8vw] font-bold text-white">Semantic Retrieval</div>
                  <div className="font-body text-[1.4vw] text-white/60 leading-relaxed">Query matched against stored chunks using relevance scoring. Top 3 chunks retrieved from most relevant documents.</div>
                </div>
              </div>
              <div className="flex items-start gap-[2vw]">
                <div className="flex-shrink-0 w-[4vh] h-[4vh] rounded-full bg-[#14b8a6] flex items-center justify-center text-[1.6vw] font-black text-[#0d4a6b] font-display">3</div>
                <div>
                  <div className="font-display text-[1.8vw] font-bold text-white">Grounded Generation</div>
                  <div className="font-body text-[1.4vw] text-white/60 leading-relaxed">BioGPT generates answers grounded in retrieved context, displaying source attribution for full transparency.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 rounded-2xl p-[2.5vw] border border-white/20 flex flex-col justify-between">
            <div>
              <div className="font-body text-[1.3vw] text-[#14b8a6] tracking-wider uppercase mb-[2vh]">Knowledge Base</div>
              <div className="space-y-[1.5vh]">
                <div className="flex items-center gap-[1vw] py-[1vh] border-b border-white/10">
                  <div className="w-[1vw] h-[1vw] rounded bg-[#14b8a6] flex-shrink-0" />
                  <span className="font-body text-[1.4vw] text-white/80">WHO Diabetes Clinical Guidelines</span>
                </div>
                <div className="flex items-center gap-[1vw] py-[1vh] border-b border-white/10">
                  <div className="w-[1vw] h-[1vw] rounded bg-[#14b8a6] flex-shrink-0" />
                  <span className="font-body text-[1.4vw] text-white/80">Cardiovascular Pharmacology Manual</span>
                </div>
                <div className="flex items-center gap-[1vw] py-[1vh] border-b border-white/10">
                  <div className="w-[1vw] h-[1vw] rounded bg-[#14b8a6] flex-shrink-0" />
                  <span className="font-body text-[1.4vw] text-white/80">Hospital Infection Control Protocol</span>
                </div>
              </div>
            </div>
            <div className="mt-[2vh]">
              <div className="font-body text-[1.3vw] text-[#14b8a6] tracking-wider uppercase mb-[1vh]">Model</div>
              <div className="font-display text-[1.8vw] font-bold text-white">BioGPT-RAG</div>
              <div className="font-body text-[1.3vw] text-white/50">PubMed + clinical guidelines fine-tuned</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
