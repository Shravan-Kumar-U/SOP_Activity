import SectionWrapper from "../components/SectionWrapper"
import img from "../assets/img6.png"
import ImageTextBlock from "../components/ImageTextBlock"

export default function Significance({ reverse }) {
  return (
    <SectionWrapper
      id="significance"
      title="Spiritual and Cultural Significance"
    >
      <ImageTextBlock
        image={img}
        alt="Spiritual significance of Akhileshwara Temple"
        reverse={reverse}
      >
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          The Shivalinga enshrined at the Akhileshwara Temple is known as the
          <i> Brihad Ghatra Shivalinga</i>, carved from smooth black stone called
          <i> Somanatha Shile</i>. Rising nearly six feet from the ground, it
          stands majestically within the sanctum.
        </p>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          During <i>abhisheka</i>, the Shivalinga is believed to shine with divine
          radiance, leaving a profound spiritual impression on devotees.
        </p>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          Rooted in ancient legends and preserved through centuries of worship,
          the Akhileshwara Temple stands as a living testimony to the region’s
          cultural, architectural, and spiritual heritage.
        </p>
      </ImageTextBlock>
    </SectionWrapper>
  )
}
