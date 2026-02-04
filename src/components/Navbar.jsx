export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        
        {/* Temple Name */}
        <div className="text-xl tracking-wide font-[Playfair_Display] text-[#7a4a12]">
          Akhileshwara Temple
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
          {[
            { label: "About", href: "#introduction" },
            { label: "History", href: "#history" },
            { label: "Architecture", href: "#architecture" },
            { label: "Festivals", href: "#festivals" },
            { label: "Significance", href: "#significance" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative transition-colors duration-300 hover:text-[#7a4a12]
                         after:absolute after:-bottom-1 after:left-0 after:h-[2px]
                         after:w-0 after:bg-[#d4a017] after:transition-all
                         after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

      </div>
    </header>
  )
}
