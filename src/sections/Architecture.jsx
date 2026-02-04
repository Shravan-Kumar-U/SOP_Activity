  import SectionWrapper from "../components/SectionWrapper"
  import img from "../assets/img1.png"
  import ImageTextBlock from "../components/ImageTextBlock"


  export default function Architecture({ reverse }) {
    return (
      <SectionWrapper
        id="architecture"
        title="Ancient Architecture and the Sanctum"
      >
        <ImageTextBlock
          image={img}
          alt="Architecture of Akhileshwara Temple"
          reverse={reverse}
        >
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            Akhileshwara Temple is regarded as a <i>Para Devasthana</i>, meaning an
            extremely ancient shrine that has existed since time immemorial.
          </p>

          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            The innermost sanctum was constructed during the reign of King Karasura
            using red stone and lime mortar. The sanctum is uniquely circular in
            shape, setting it apart from most Shiva temples in the region.
          </p>

          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            A remarkable feature of this structure is that cement and limestone do
            not naturally blend together. This unusual phenomenon is considered
            sacred by devotees and adds to the temple’s spiritual significance.
          </p>

          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            The original structure of the sanctum has been preserved strictly
            according to divine guidance received through <i>Prashne</i> (ritual
            divination), ensuring that the temple’s ancient form remains untouched.
          </p>
        </ImageTextBlock>
      </SectionWrapper>
    )
  }
