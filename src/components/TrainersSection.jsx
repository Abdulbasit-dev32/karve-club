export default function TrainersSection() {
  return (
    <section
      className="relative bg-black overflow-hidden"
      style={{ height: "634px" }}
    >
      {/* Trainer photo grid — left side */}
      <img
        src="/images/trainer-1.jpg"
        alt="Trainer"
        className="absolute object-cover rounded-xs"
        style={{ left: 137, top: 39, width: 243, height: 244 }}
      />
      <img
        src="/images/trainer-4.jpg"
        alt="Trainer"
        className="absolute object-cover rounded-xs"
        style={{ left: 421, top: 108, width: 243, height: 243 }}
      />
      <img
        src="/images/trainer-2.jpg"
        alt="Trainer"
        className="absolute object-cover rounded-xs"
        style={{ left: 138, top: 323, width: 243, height: 242 }}
      />
      <img
        src="/images/trainer-3.jpg"
        alt="Trainer"
        className="absolute object-cover rounded-xs"
        style={{ left: 421, top: 391, width: 243, height: 243 }}
      />

      {/* Text block — dark right half, flows as a column */}
      <div
        className="absolute flex flex-col"
        style={{ left: "50%", top: 192, width: 383 }}
      >
        <h2 className="text-white text-[40px] font-medium tracking-[-0.8px] leading-[1.2]">
          Taught only by those
          <br />
          who qualify
        </h2>
        <p className="text-[#c7c8c6] text-base font-light tracking-[-0.32px] leading-relaxed mt-5">
          Every KARVE class is led by instructors trained in the KARVE method,
          the Transformer machine and precise resistance-based movement.
          <br />
          <br />
          You will be guided through every sequence with clear instruction,
          technical control and motivating energy — whether it is your first
          class or part of your regular Pilates routine.
        </p>
      </div>

      {/* Meet the Team button — bottom right */}
      <div className="absolute" style={{ right: 40, top: 501, width: 185 }}>
        <button className="w-full h-9.25 bg-white border border-white text-black text-[20px] font-medium tracking-[-0.4px] rounded-xs hover:bg-transparent hover:text-white transition-colors">
          Meet the Team
        </button>
      </div>
    </section>
  );
}
