export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#8b571c] to-[#6f4315] text-white">
      <div className="max-w-6xl mx-auto px-5 py-6 text-center space-y-2">
        
        {/* Temple Name */}
        <p className="font-[Playfair_Display] text-lg tracking-wide">
          Akhileshwara Temple
        </p>

        {/* Divider */}
        <div className="w-12 h-[2px] bg-[#d4a017] mx-auto"></div>

        {/* Location */}
        <p className="text-xs opacity-90">
          Polali · Bantwala Taluk · Karnataka
        </p>

        {/* Copyright */}
        <p className="text-[11px] opacity-75 leading-relaxed">
          © {new Date().getFullYear()} Akhileshwara Temple. Preserving faith,
          history, and tradition.
        </p>

      </div>
    </footer>
  )
}
