import { Seo } from "../components/Seo"
import { CTASection } from "../components/CTASection"
import { About } from "../sections/About"
import { GlobalPresence } from "../sections/GlobalPresence"
import { Hero } from "../sections/Hero"
import { Products } from "../sections/Products"
import { QualitySection } from "../sections/QualitySection"
import { VisionMission } from "../sections/VisionMission"
import { WhyChooseUs } from "../sections/WhyChooseUs"

const description =
  "Discover premium Indian agricultural products from AIM Universal LLP. Explore turmeric fingers, raw peanuts, white onion powder, hulled white sesame and natural white sesame."

export default function Home() {
  return (
    <>
      <Seo
        title="AIM Universal LLP | Premium Indian Agricultural Products Exporter"
        description={description}
        path="/"
      />
      <Hero />
      <About />
      <Products />
      <VisionMission />
      <WhyChooseUs />
      <GlobalPresence />
      <QualitySection />
      <CTASection />
    </>
  )
}
