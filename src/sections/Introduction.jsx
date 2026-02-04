import SectionWrapper from "../components/SectionWrapper"

export default function Introduction() {
  return (
    <SectionWrapper
      id="introduction"
      title="Akhileshwara Temple – A Historical and Spiritual Abode"
    >
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          The Akhileshwara Temple is located in Polali village, Karingala grama,
          Bantwala taluk, Karnataka. It is the only Shiva temple in Karnataka
          bearing the name{" "}
          <span className="font-semibold text-[#7a4a12]">
            Akhileshwara
          </span>.
        </p>

        <div className="w-20 h-[2px] bg-[#d4a017] mx-auto"></div>

        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          In Polali, Lord Akhileshwara is revered as the{" "}
          <i>Grama Deva</i> (village deity) and has been worshipped with deep
          faith and devotion by generations of devotees.
        </p>
      </div>
    </SectionWrapper>
  )
}
