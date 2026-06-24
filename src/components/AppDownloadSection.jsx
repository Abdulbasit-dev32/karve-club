
export default function AppDownloadSection() {
  return (
    <section className="relative bg-black overflow-hidden" style={{ height: '581px' }}>

      {/* Right: app visual */}
      <img
        src="/images/app.jpg"
        alt="KARVE app"
        className="absolute object-cover"
        style={{ left: 676, top: 1, width: 800, height: 580 }}
      />

      {/* Left gradient so text stays readable */}
      <div
        className="absolute top-0 left-0 h-full bg-linear-to-r from-black via-black/80 to-transparent pointer-events-none"
        style={{ width: '55%' }}
      />

      {/* Text block — flows as a column so nothing overlaps */}
      <div className="absolute flex flex-col" style={{ left: 137, top: 181, width: 466 }}>
        <h2 className="text-white text-[40px] font-medium tracking-[-0.8px] leading-[1.2]">
          Get our app for the<br />best booking experience
        </h2>
        <p className="text-[#c7c8c6] text-base font-light tracking-[-0.32px] leading-relaxed mt-4.5">
          Our app makes booking classes, buying passes, and signing up for a membership a breeze.
        </p>
      </div>

      {/* Store buttons */}
      <div className="absolute flex gap-4" style={{ left: 137, top: 369 }}>
        {/* App Store */}
        <button className="flex items-center gap-1.75 bg-black border border-[#a6a6a6] rounded-md overflow-hidden hover:border-white transition-colors" style={{ width: 120, height: 40, padding: '0 7px' }}>
          <img src="/images/icon-apple.png" alt="" className="w-5 h-6 object-contain shrink-0" />
          <div className="text-left leading-none">
            <p className="text-white text-[9px] font-medium mb-0.5">Download on the</p>
            <p className="text-white text-lg tracking-[-0.47px] leading-none">App Store</p>
          </div>
        </button>

        {/* Google Play */}
        <button className="flex items-center gap-1.75 bg-black border border-[#a6a6a6] rounded-md overflow-hidden hover:border-white transition-colors" style={{ width: 120, height: 40, padding: '0 7px' }}>
          <img src="/images/icon-playstore.png" alt="" className="w-5 h-6 object-contain shrink-0" />
          <div className="text-left leading-none">
            <p className="text-white text-[10px] uppercase leading-none mb-0.75">GET IT ON</p>
            <img src="/images/icon-google-play-text.png" alt="Google Play" className="h-3.75 object-contain" style={{ transform: 'scaleX(-1)' }} />
          </div>
        </button>
      </div>
    </section>
  )
}
