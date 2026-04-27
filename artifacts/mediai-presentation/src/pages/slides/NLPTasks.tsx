export default function NLPTasks() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f0f7fa]">
      <div className="absolute top-0 left-0 w-[30vw] h-[30vh] bg-[#0d4a6b]/5 rounded-br-full" />
      <div className="absolute bottom-0 right-0 w-[25vw] h-[25vh] bg-[#14b8a6]/10 rounded-tl-full" />

      <div className="relative z-10 flex flex-col justify-center h-full px-[7vw]">
        <div className="flex items-center gap-[1vw] mb-[2vh]">
          <div className="w-[0.4vw] h-[5vh] bg-[#14b8a6] rounded-full" />
          <span className="font-body text-[1.4vw] text-[#4a7c9b] font-semibold tracking-wider uppercase">
            Three NLP Sub-Tasks
          </span>
        </div>
        <h2 className="font-display text-[4.2vw] font-black text-[#0d4a6b] leading-tight tracking-tighter mb-[4vh]">
          Clinical NLP Pipeline
        </h2>

        <div className="grid grid-cols-3 gap-[2.5vw]">
          <div className="relative">
            <div className="bg-[#0d4a6b] text-white rounded-xl p-[2.5vw] h-full">
              <div className="font-display text-[5vw] font-black text-[#14b8a6] mb-[1vh]">01</div>
              <div className="font-display text-[2vw] font-bold mb-[1.5vh]">Text Summarization</div>
              <div className="font-body text-[1.4vw] text-white/70 leading-relaxed mb-[2vh]">
                Condenses clinical notes, discharge summaries, and lab reports into structured key-point summaries.
              </div>
              <div className="border-t border-white/20 pt-[1.5vh]">
                <div className="font-body text-[1.3vw] text-[#14b8a6]">Model: BioBART-v2-Clinical</div>
                <div className="font-body text-[1.2vw] text-white/50">Fine-tuned on MIMIC-III dataset</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white border border-[#e0eef7] shadow-sm rounded-xl p-[2.5vw] h-full">
              <div className="font-display text-[5vw] font-black text-[#14b8a6] mb-[1vh]">02</div>
              <div className="font-display text-[2vw] font-bold text-[#0d4a6b] mb-[1.5vh]">Sentiment Analysis</div>
              <div className="font-body text-[1.4vw] text-[#4a7c9b] leading-relaxed mb-[2vh]">
                Analyzes patient feedback and clinical notes for sentiment, emotions, and critical clinical flags.
              </div>
              <div className="border-t border-[#e0eef7] pt-[1.5vh]">
                <div className="font-body text-[1.3vw] text-[#0d4a6b]">Model: ClinicalBERT-Sentiment</div>
                <div className="font-body text-[1.2vw] text-[#4a7c9b]">Fine-tuned on patient records</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-[#e0eef7] rounded-xl p-[2.5vw] h-full">
              <div className="font-display text-[5vw] font-black text-[#0d4a6b] mb-[1vh]">03</div>
              <div className="font-display text-[2vw] font-bold text-[#0d4a6b] mb-[1.5vh]">Medical Q&A</div>
              <div className="font-body text-[1.4vw] text-[#4a7c9b] leading-relaxed mb-[2vh]">
                Answers complex medical questions with confidence scores, clinical sources, and follow-up suggestions.
              </div>
              <div className="border-t border-[#0d4a6b]/20 pt-[1.5vh]">
                <div className="font-body text-[1.3vw] text-[#0d4a6b]">Model: MedPaLM-2</div>
                <div className="font-body text-[1.2vw] text-[#4a7c9b]">Fine-tuned on MedQA-USMLE</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
