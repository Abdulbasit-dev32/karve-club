export default function Footer() {
  const columns = [
    {
      title: "Partnerships",
      bold: true,
      items: ["Brand events", "Franchise inquiry"],
    },
    {
      title: "Support",
      bold: true,
      items: ["FAQs", "Manage membership"],
    },
    {
      title: "Policies",
      bold: true,
      items: ["Return & Refund Policy", "Privacy Policy", "Terms of Service"],
    },
    {
      title: "Contact",
      bold: true,
      items: [
        "Please expect responses between\n00:00 - 00:00 GMT",
        "email@address.com",
        "+44 XX XXXX XXXX",
        "Address goes here,\nLondon, England XX",
      ],
    },
  ];

  return (
    <footer
      className="bg-white relative overflow-hidden"
      style={{ minHeight: 325 }}
    >
      <div
        className="flex"
        style={{
          paddingTop: 48,
          paddingBottom: 48,
          paddingLeft: 40,
          paddingRight: 40,
        }}
      >
        {/* Left: logo + copyright + social */}
        <div
          className="flex flex-col justify-between shrink-0"
          style={{ width: 220 }}
        >
          <div>
            <img
              src="/images/logo-white.svg"
              alt="KARVE"
              className="h-3 w-auto invert"
              style={{ marginBottom: 25 }}
            />
            <p
              className="text-[#585858] text-[12px] tracking-[-0.24px]"
              style={{ fontFamily: "inherit" }}
            >
              Copyright 2025
            </p>
          </div>
          {/* Social icons */}
          <div className="flex items-center gap-3.5" style={{ marginTop: 24 }}>
            <img
              src="/images/social-instagram.png"
              alt="Instagram"
              className="w-7 h-7 object-contain"
            />
            <img
              src="/images/social-tiktok.png"
              alt="TikTok"
              className="w-7 h-7 object-contain"
            />
            <img
              src="/images/social-facebook-c.png"
              alt="Facebook"
              className="w-7 h-7 object-contain"
            />
            <img
              src="/images/social-youtube.png"
              alt="YouTube"
              className="w-9.5 h-9.5 object-contain"
            />
          </div>
        </div>

        {/* Right: link columns */}
        <div className="flex flex-1 justify-end gap-12">
          {columns.map((col) => (
            <div key={col.title} className="min-w-40">
              <p className="text-black font-bold text-base leading-normal mb-6">
                {col.title}
              </p>
              <ul className="space-y-6">
                {col.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[#454545] text-base leading-normal hover:text-black transition-colors whitespace-pre-line"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
