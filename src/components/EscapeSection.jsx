
export default function EscapeSection() {
  return (
    <section className="relative overflow-hidden" style={{ height: '1080px' }}>

      {/* Full-bleed photo */}
      <img
        src="/images/escape.jpg"
        alt="KARVE lounge"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Top gradient — Figma: rotated -90deg linear, from transparent to #04040c, 250px tall */}
      <div className="absolute inset-x-0 top-0 h-62.5 bg-linear-to-b from-[#04040c] to-transparent pointer-events-none" />

      {/* Text block — flows as a column so nothing overlaps */}
      <div className="absolute flex flex-col" style={{ left: 41, top: 78, width: 502 }}>
        <h2 className="text-white text-[40px] font-medium tracking-[-0.8px] leading-[1.2]">
          An escape with every visit
        </h2>
        <p className="text-[#c7c8c6] text-base font-light tracking-[-0.32px] leading-relaxed mt-3">
          Enjoy thoughtfully designed spaces. Recharge with craft coffees, matcha lattes,
          and more nutritional bites and beverages.
        </p>
      </div>
    </section>
  )
}
