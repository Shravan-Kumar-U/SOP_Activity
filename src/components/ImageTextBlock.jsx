
export default function ImageTextBlock({ image, alt, children, reverse }) {
  return (
    <div
      className={`flex flex-col md:flex-row items-center gap-10
      ${reverse ? "md:flex-row-reverse" : ""}`}
    >
      <div className="w-full md:w-1/3">
        <img
          src={image}
          alt={alt}
          className="w-full rounded-2xl shadow-lg object-cover"
        />
      </div>

      <div className="w-full md:w-2/3 space-y-4 text-gray-800 leading-7 text-base sm:text-lg">
  {children}
</div>
    </div>
  )
}
