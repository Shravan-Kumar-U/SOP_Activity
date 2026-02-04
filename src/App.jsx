import Navbar from "./components/Navbar"
import Hero from "./sections/Hero"
import Introduction from "./sections/Introduction"
import History from "./sections/History"
import Architecture from "./sections/Architecture"
import DivineRelation from "./sections/DivineRelation"
import Festivals from "./sections/Festivals"
import SacredBeliefs from "./sections/SacredBeliefs"
import Significance from "./sections/Significance"
import Footer from "./sections/Footer"

const sections = [
  History,
  Architecture,
  DivineRelation,
  Festivals,
  SacredBeliefs,
  Significance,
]

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Introduction />

      {sections.map((Section, index) => (
        <Section key={index} reverse={index % 2 !== 0} />
      ))}

      <Footer />
    </>
  )
}

export default App
