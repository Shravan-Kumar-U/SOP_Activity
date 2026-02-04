import hero from "../assets/festival.png"

export default function Hero() {
  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden">
      
      {/* Background Image */}
      <img
        src={hero}
        alt="Akhileshwara Temple"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 text-white">
        
        <h1 className="text-4xl md:text-6xl font-[Playfair_Display] tracking-wide">
          Akhileshwara Temple
        </h1>

        {/* Golden Divider */}
        <div className="w-24 h-[2px] bg-[#d4a017] my-6"></div>

        <p className="text-base md:text-lg tracking-wide">
          Polali · Bantwala Taluk · Karnataka
        </p>

        <p className="mt-2 text-sm md:text-base opacity-90 italic">
          Grama Deva · Akilananda Brahmanda Nayaka
        </p>
      </div>
    </section>
  )
}
