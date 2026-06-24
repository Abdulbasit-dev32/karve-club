const navLinks = ['Beginners', 'Membership & Passes', 'Clubs', 'Schedule', 'More']

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 h-[93px]">
      {/* Figma: gradient shadow from top-black to transparent */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />

      <a href="#" className="relative z-10">
        <img src="/images/logo-white.svg" alt="KARVE" className="h-[14px] w-auto" />
      </a>

      <div className="relative z-10 flex items-center gap-10">
        {navLinks.map(link => (
          <a key={link} href="#" className="text-white text-base font-medium leading-[1.5] hover:opacity-60 transition-opacity" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            {link}
          </a>
        ))}
      </div>

      <button className="relative z-10 border border-white text-white text-sm font-medium px-6 py-2 rounded-[2px] hover:bg-white hover:text-black transition-colors">
        Book Class
      </button>
    </nav>
  )
}
