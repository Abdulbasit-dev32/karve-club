export default function PrivacySection() {
  return (
    <section className="relative bg-[#04040c] overflow-hidden" style={{ height: 810 }}>

      {/* Left photo */}
      <div className="absolute left-0 top-0 h-full" style={{ width: '43.5%' }}>
        <img
          src="/images/privacy.jpg"
          alt=""
          className="w-full h-full object-cover object-center"
          style={{ transform: 'scale(1.157) translateY(-4.6%)' }}
        />
      </div>

      {/* Gradient bridge */}
      <div
        className="absolute top-0 h-full bg-linear-to-r from-transparent to-[#04040c] pointer-events-none"
        style={{ left: '33%', width: '17%' }}
      />

      {/* Text block — dark right half, flows as a column */}
      <div className="absolute flex flex-col" style={{ left: '50%', top: 183, width: 555 }}>
        <h2 className="text-white text-[40px] font-medium tracking-[-0.8px] leading-[1.2]">
          Studios designed for privacy,<br />focus and performance
        </h2>
        <p className="text-[#c7c8c6] text-base font-light tracking-[-0.32px] leading-relaxed mt-12">
          Each of our studios features a limited number of Transformers and dim lighting,
          creating a private atmosphere where you can truly be yourself.
          <br /><br />
          For clients seeking ultimate discretion, we offer private training sessions.
        </p>
      </div>

      {/* Buttons — bottom right */}
      <div className="absolute flex gap-4" style={{ right: 40, top: 730 }}>
        <button className="h-10 w-46.25 bg-white border border-white text-black text-[20px] font-medium tracking-[-0.4px] rounded-xs hover:bg-transparent hover:text-white transition-colors">
          Club Locations
        </button>
        <button className="h-10 w-46.25 bg-white border border-white text-black text-[20px] font-medium tracking-[-0.4px] rounded-xs hover:bg-transparent hover:text-white transition-colors">
          Private Sessions
        </button>
      </div>
    </section>
  )
}
