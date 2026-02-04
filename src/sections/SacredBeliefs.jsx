import SectionWrapper from "../components/SectionWrapper"
import img from "../assets/img3.png"
import ImageTextBlock from "../components/ImageTextBlock"

export default function SacredBeliefs({ reverse }) {
  return (
    <SectionWrapper
      id="beliefs"
      title="Sacred Beliefs and Natural Protection"
    >
      <ImageTextBlock
        image={img}
        alt="Sacred beliefs of Akhileshwara Temple"
        reverse={reverse}
      >
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          The Akhileshwara Temple is situated near a lake in a region that
          experiences heavy rainfall and frequent floods.
        </p>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          According to long-standing local belief, if floodwaters were ever to
          reach the Akhileshwara Temple, the entire regions of Polali and
          Mangaluru would be submerged.
        </p>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          Ancient texts such as <i>Ratopakayana</i> are also believed to contain
          references to Lord Akhileshwara, further affirming the temple’s sacred
          and timeless significance.
        </p>
      </ImageTextBlock>
    </SectionWrapper>
  )
}
