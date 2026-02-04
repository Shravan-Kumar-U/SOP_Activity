export default function SectionWrapper({ id, title, children }) {
  return (
    <section
      id={id}
      className="py-20 px-5 sm:px-8"
      style={{ backgroundColor: "var(--color-lightbg)" }}
    >
      {/* Title */}
      <div className="max-w-6xl mx-auto mb-12 text-center">
        <h2 className="text-2xl sm:text-4xl font-[Playfair_Display] text-[#7a4a12]">
          {title}
        </h2>

        <div className="w-16 h-[3px] bg-[#d4a017] mt-3 mx-auto"></div>
      </div>

      {/* Typography Wrapper (SAFE) */}
      <div className="max-w-6xl mx-auto">
        <div className="prose prose-stone prose-lg max-w-none">
          {children}
        </div>
      </div>
    </section>
  )
}
