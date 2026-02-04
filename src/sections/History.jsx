import SectionWrapper from "../components/SectionWrapper"
import img from "../assets/img2.png"
import ImageTextBlock from "../components/ImageTextBlock"

export default function History({ reverse }) {
  return (
    <SectionWrapper
      id="history"
      title="Puranic and Historical Origin"
    >
      <ImageTextBlock
        image={img}
        alt="Puranic history of Akhileshwara Temple"
        reverse={reverse}
      >
        {/* Text container with Introduction-style typography */}
        <div className="max-w-4xl space-y-6">
          
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            According to the Puranas, as described by Suratha Maharaja, the
            principal divine power in Polali is Devi, who resides in the form of a
            <i className="ml-1 italic"> mrinmaya vigraha</i> (clay idol).
          </p>

          

          <p className="text-base sm:text-xl text-gray-700 leading-relaxed">
            The same Purana mentions a king named Karasura, a devoted worshipper
            of Lord Shiva, who ruled an empire extending from Dakshina Kannada to
            Mangeshwara in present-day Kerala.
          </p>

          <p className="text-base sm:text-xl text-gray-700 leading-relaxed">
            It is believed that King Karasura constructed several Shiva temples
            across his kingdom. While some temples still preserve historical
            records, others have lost them over time, surviving only through
            oral tradition.
          </p>

        </div>
      </ImageTextBlock>
    </SectionWrapper>
  )
}
