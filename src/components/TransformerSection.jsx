export default function TransformerSection() {
  return (
    <section
      className="relative bg-[#04040c] overflow-hidden"
      style={{ height: 810 }}
    >
      <div
        className="absolute flex flex-col text-center"
        style={{ right: "50%", top: 197, width: 514 }}
      >
        <h2 className="text-white text-[40px] font-medium tracking-[-0.8px] leading-[1.2]">
          The KARVE Transformer
        </h2>
        <p className="text-[#c7c8c6] text-base font-light tracking-[-0.32px] leading-relaxed mt-12">
          KARVE classes are performed on custom-built KARVE Transformer
          machines, created to deliver smooth resistance, precise control and
          full-body activation.
          <br />
          <br />
          The machine allows you to move through slow, intentional sequences
          that build strength, improve posture and challenge your muscles
          without the impact of traditional high-intensity training.
        </p>
      </div>

      <img
        src="/images/transformer.jpg"
        alt="KARVE Transformer machine"
        className="absolute object-cover"
        style={{ left: 779, top: 250, width: 472, height: 280 }}
      />
    </section>
  );
}
