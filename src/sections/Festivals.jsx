import SectionWrapper from "../components/SectionWrapper"
import ImageTextBlock from "../components/ImageTextBlock"
import festival from "../assets/img5.png"

export default function Festivals({reverse}) {
  return (
    <SectionWrapper
      id="festivals"
      title="Festivals and Rituals"
      className={reverse ? "bg-stone-50" : ""}
    >
     <ImageTextBlock image={festival} alt="Festivals at Akhileshwara Temple" reverse={reverse}>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          The month of Karthika, from Deepavali to the Lakshadweepa festival,
          holds special significance at the Akhileshwara Temple and is observed
          with great devotion and spiritual fervor.
        </p>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          Maha Shivaratri is another major festival celebrated here. On this
          sacred occasion, the special <i>Varadashankara Pooja</i> is performed
          in the evening, followed by <i>jagarane</i> (night vigil), bhajans,
          and traditional rituals.
        </p>
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
          In addition to these major festivals, the temple also observes other important ritual days associated with the lunar calendar, during which special poojas and offerings are conducted. These festivals not only strengthen the spiritual bond between devotees and the deity but also serve as occasions for the community to come together in shared faith and devotion.
        </p>
      </ImageTextBlock>
    </SectionWrapper>
  )
}
