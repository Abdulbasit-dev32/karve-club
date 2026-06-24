export default function Hero() {
  return (
    <section className="relative h-screen bg-black overflow-hidden">
      <img
        src="/images/hero.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Bottom shadow gradient matching Figma */}
      <div className="absolute inset-x-0 bottom-0 h-72 bg-linear-to-t from-[#04040c] via-[#04040c]/50 to-transparent" />

      {/* Text bottom-left + button bottom-right */}
      <div className="absolute bottom-9.5 left-10 right-10.25 flex items-end justify-between">
        <div>
          {/* Figma: title at bottom-63px, subtitle at bottom-38px → title sits above subtitle */}
          <h1 className="text-white text-[40px] font-medium tracking-[-0.8px] leading-normal mb-6.25">
            Transform your body. Transform your mind.
          </h1>
          <p className="text-white text-base font-light tracking-[-0.32px] leading-normal">
            Experience London's high intensity, low impact Pilates method
          </p>
        </div>

        {/* Book Class button — bottom-right */}
        <div className="shrink-0 mb-0">
          <button className="bg-white border border-white text-black text-[20px] font-medium tracking-[-0.4px] rounded-xs w-37 h-10 hover:bg-transparent hover:text-white transition-colors">
            Book Class
          </button>
        </div>
      </div>
    </section>
  )
}
