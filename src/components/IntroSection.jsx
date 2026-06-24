export default function IntroSection() {
  return (
    <section className="relative bg-[#04040c] overflow-hidden" style={{ height: 810 }}>

      {/* Left photo */}
      <div className="absolute left-0 top-0 h-full" style={{ width: '45.3%' }}>
        <img src="/images/intro.jpg" alt="" className="w-full h-full object-cover object-center" />
      </div>

      {/* Gradient bridge transparent → dark */}
      <div
        className="absolute top-0 h-full bg-linear-to-r from-transparent to-[#04040c] pointer-events-none"
        style={{ left: '33%', width: '17%' }}
      />

      {/* Text block — right half, flows as a column so nothing overlaps */}
      <div className="absolute flex flex-col" style={{ left: '50%', top: 249, width: 680 }}>
        <h2 className="text-white text-[40px] font-medium tracking-[-0.8px] leading-[1.2]">
          Introducing<br />Transformer Pilates™
        </h2>
        <p className="text-[#c7c8c6] text-base font-light tracking-[-0.32px] leading-relaxed mt-10">
          Founded in London, KARVE's signature method fuses classical, low impact Pilates
          with high intensity training to deliver a complete and transformative workout in
          50 minutes. Slow, intentional movements are paired with energetic music and
          motivating trainers who are always there to tell you "yes you can!" We include a
          body-readying warm up, stretching, and a meditative cool-down, helping you feel
          physically challenged and mentally rejuvenated.
        </p>
      </div>

      {/* Bottom-right: label + button */}
      <div className="absolute text-center" style={{ right: 40, top: 691, width: 188 }}>
        <p className="text-white text-base font-light tracking-[-0.32px] leading-normal">
          New and want to prepare?
        </p>
      </div>
      <div className="absolute" style={{ right: 40, top: 730, width: 185 }}>
        <button className="w-full h-10 bg-white border border-white text-black text-[20px] font-medium tracking-[-0.4px] rounded-xs hover:bg-transparent hover:text-white transition-colors">
          Beginner's Guide
        </button>
      </div>
    </section>
  )
}
