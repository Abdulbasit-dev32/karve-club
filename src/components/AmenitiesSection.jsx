export default function AmenitiesSection() {
  return (
    <section
      className="relative bg-[#04040c] overflow-hidden"
      style={{ height: "810px" }}
    >
      {/* Right photo — starts 28.6% from left */}
      <div
        className="absolute top-0 h-full"
        style={{ left: "28.6%", right: 0 }}
      >
        <img
          src="/images/amenities.jpg"
          alt="KARVE amenities"
          className="w-full h-full object-cover object-left"
        />
      </div>

      {/* Left gradient overlay — dark left → transparent right */}
      <div
        className="absolute top-0 left-0 h-full bg-linear-to-r from-[#04040c] via-[#04040c]/90 to-transparent pointer-events-none"
        style={{ width: "52%" }}
      />

      {/* Text block — flows as a column so nothing overlaps */}
      <div
        className="absolute flex flex-col"
        style={{ left: 40, top: 307, width: 416 }}
      >
        <h2 className="text-white text-[40px] font-medium tracking-[-0.8px] leading-[1.2]">
          Amenities that feel like
          <br />
          home away from home
        </h2>
        <p className="text-[#c7c8c6] text-base font-light tracking-[-0.32px] leading-relaxed mt-12">
          Each KARVE location features relaxing changing rooms with premium body
          care products, so that you can feel recharged after every session.
        </p>
      </div>
    </section>
  );
}
