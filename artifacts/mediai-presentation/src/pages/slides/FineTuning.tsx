export default function FineTuning() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#f0f7fa]">
      <div className="absolute top-0 right-0 w-[40vw] h-full bg-gradient-to-l from-[#e0eef7] to-transparent" />

      <div className="relative z-10 h-full flex flex-col justify-center px-[7vw]">
        <div className="flex items-center gap-[1vw] mb-[2vh]">
          <div className="w-[0.4vw] h-[5vh] bg-[#0d4a6b] rounded-full" />
          <span className="font-body text-[1.4vw] text-[#4a7c9b] font-semibold tracking-wider uppercase">
            Fine Tuning — Part II
          </span>
        </div>
        <h2 className="font-display text-[4vw] font-black text-[#0d4a6b] leading-tight tracking-tighter mb-[4vh]">
          Domain-Specific Model Adaptation
        </h2>

        <div className="grid grid-cols-2 gap-[4vw]">
          <div className="space-y-[2.5vh]">
            <div className="bg-white rounded-xl p-[2.5vw] border-l-[0.5vw] border-[#0d4a6b] shadow-sm">
              <div className="font-display text-[1.8vw] font-bold text-[#0d4a6b] mb-[1vh]">BioBART — Summarization</div>
              <div className="font-body text-[1.4vw] text-[#4a7c9b] leading-relaxed">Fine-tuned on MIMIC-III clinical note corpus. 22,000+ de-identified discharge summaries. Optimized ROUGE-L: 0.42 on clinical benchmark.</div>
            </div>
            <div className="bg-white rounded-xl p-[2.5vw] border-l-[0.5vw] border-[#14b8a6] shadow-sm">
              <div className="font-display text-[1.8vw] font-bold text-[#0d4a6b] mb-[1vh]">ClinicalBERT — Sentiment</div>
              <div className="font-body text-[1.4vw] text-[#4a7c9b] leading-relaxed">Fine-tuned on patient satisfaction surveys and clinical assessments. 4-class sentiment with clinical flag detection. F1: 0.87.</div>
            </div>
            <div className="bg-white rounded-xl p-[2.5vw] border-l-[0.5vw] border-[#0d4a6b] shadow-sm">
              <div className="font-display text-[1.8vw] font-bold text-[#0d4a6b] mb-[1vh]">MedPaLM-2 — Q&A</div>
              <div className="font-body text-[1.4vw] text-[#4a7c9b] leading-relaxed">Fine-tuned on MedQA-USMLE and MedMCQA datasets. 34,000+ medical question-answer pairs. Accuracy: 87.2% on USMLE step 1.</div>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div className="bg-[#0d4a6b] text-white rounded-xl p-[2.5vw]">
              <div className="font-body text-[1.3vw] text-[#14b8a6] uppercase tracking-wider mb-[2vh]">Training Strategy</div>
              <div className="space-y-[1.5vh]">
                <div className="flex items-start gap-[1.5vw]">
                  <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#14b8a6] flex-shrink-0 mt-[0.8vh]" />
                  <div>
                    <div className="font-body text-[1.5vw] font-semibold">LoRA Adapters</div>
                    <div className="font-body text-[1.3vw] text-white/60">Low-rank adaptation for efficient fine-tuning with minimal parameters</div>
                  </div>
                </div>
                <div className="flex items-start gap-[1.5vw]">
                  <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#14b8a6] flex-shrink-0 mt-[0.8vh]" />
                  <div>
                    <div className="font-body text-[1.5vw] font-semibold">Differential Privacy</div>
                    <div className="font-body text-[1.3vw] text-white/60">HIPAA-compliant training with noise injection for patient data protection</div>
                  </div>
                </div>
                <div className="flex items-start gap-[1.5vw]">
                  <div className="w-[0.8vw] h-[0.8vw] rounded-full bg-[#14b8a6] flex-shrink-0 mt-[0.8vh]" />
                  <div>
                    <div className="font-body text-[1.5vw] font-semibold">Domain Validation</div>
                    <div className="font-body text-[1.3vw] text-white/60">Evaluated against clinical expert annotations and benchmark datasets</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#e0eef7] rounded-xl p-[2.5vw] mt-[2vh]">
              <div className="font-body text-[1.3vw] text-[#4a7c9b] uppercase tracking-wider mb-[1.5vh]">Datasets Used</div>
              <div className="grid grid-cols-2 gap-[1vw]">
                <div className="font-body text-[1.4vw] text-[#0d4a6b] font-semibold">MIMIC-III</div>
                <div className="font-body text-[1.4vw] text-[#0d4a6b] font-semibold">MedQA-USMLE</div>
                <div className="font-body text-[1.4vw] text-[#0d4a6b] font-semibold">PubMed</div>
                <div className="font-body text-[1.4vw] text-[#0d4a6b] font-semibold">MedMCQA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
