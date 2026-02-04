import SectionWrapper from "../components/SectionWrapper"
import img from "../assets/festival.png"
import ImageTextBlock from "../components/ImageTextBlock"

export default function DivineRelation({ reverse }) {
  return (
    <SectionWrapper
      id="divine-relationship"
      title="Divine Relationship with Polali"
    >
      <ImageTextBlock
        image={img}
        alt="Divine relationship with Polali"
        reverse={reverse}
      >
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          The deities of Devi, Skanda, and Ganapati are worshipped at Polali,
          located approximately five kilometers from the Akhileshwara Temple.
        </p>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          Symbolically, Lord Akhileshwara, revered as <i>Akilananda Brahmanda
          Nayaka</i>, and Devi, worshipped as <i>Akilananda Brahmanda Nayaki</i>,
          are regarded as divine consorts. Their temples share a sacred and
          eternal relationship.
        </p>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          As part of this divine tradition, invitations are always extended to
          the Akhileshwara Temple during festivals celebrated at Polali. This
          practice reflects the spiritual bond between the two temples and has
          been preserved through generations.
        </p>
      </ImageTextBlock>
    </SectionWrapper>
  )
}
