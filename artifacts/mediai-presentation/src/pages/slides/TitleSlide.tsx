const base = import.meta.env.BASE_URL;

export default function TitleSlide() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <img
        src={`${base}hero-bg.png`}
        crossOrigin="anonymous"
        alt="Healthcare AI background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d4a6b]/90 via-[#0d4a6b]/75 to-transparent" />
      <div className="relative z-10 flex flex-col justify-center h-full px-[8vw]">
        <div className="flex items-center gap-[1.5vw] mb-[3vh]">
          <div className="w-[0.6vw] h-[8vh] bg-accent rounded-full" />
          <span className="font-body text-[1.6vw] text-accent font-semibold tracking-widest uppercase">
            CCZG506 — Assignment II
          </span>
        </div>
        <h1 className="font-display text-[7vw] font-black text-white leading-none tracking-tighter mb-[2vh]">
          MediAI
        </h1>
        <h2 className="font-display text-[3.2vw] font-bold text-[#a8d8ea] mb-[4vh] leading-tight">
          API-Driven Healthcare Intelligence
        </h2>
        <p className="font-body text-[1.8vw] text-white/75 max-w-[45vw] leading-relaxed">
          Natural Language Processing for clinical decision support — Summarization, Sentiment Analysis, Question Answering, and Retrieval-Augmented Generation.
        </p>
        <div className="mt-[5vh] flex items-center gap-[3vw]">
          <div className="h-[0.15vh] w-[6vw] bg-accent" />
          <span className="font-body text-[1.5vw] text-white/60">
            API-Driven Cloud Native Solutions
          </span>
        </div>
      </div>
    </div>
  );
}
