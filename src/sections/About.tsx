import { Reveal } from "../components/Reveal"

export function About() {
  return (
    <section id="about" className="bg-cream text-ink">
      <div className="mx-auto grid max-w-[1440px] items-end gap-14 px-6 py-24 md:px-10 lg:grid-cols-12 lg:gap-16 lg:py-36">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-natural">
            <span className="text-gold-deep">01</span>
            <span className="mx-3 text-gold/80">/</span>
            The house
          </p>
          <h2 className="display mt-5 text-[clamp(2.7rem,5vw,4.6rem)]">
            Rooted in India.
            <br />
            Growing Globally.
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
            AIM Universal LLP is committed to connecting India’s agricultural richness with global markets through
            quality-focused sourcing, reliable partnerships, and premium agricultural products.
          </p>
          <p className="mt-10 border-l border-gold pl-5 font-serif text-[1.7rem] italic leading-snug text-forest">
            Quality, consistency and trust — carried from the field into every conversation with a buyer.
          </p>
        </Reveal>

        <div className="relative lg:col-span-7">
          <div className="relative overflow-hidden" data-clip>
            <img
              src="/images/about.webp"
              alt="Green fields at dusk, with a warm sky over the crop"
              data-parallax
              className="aspect-[4/5] w-full scale-110 object-cover object-[center_62%] md:aspect-[5/4]"
              loading="lazy"
            />
          </div>
          <div className="relative z-10 -mt-16 ml-4 max-w-xs bg-forest px-6 py-6 text-cream md:absolute md:-left-10 md:bottom-10 md:ml-0">
            <p className="font-serif text-2xl italic leading-snug">Every lot begins with the land it was grown on.</p>
            <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-gold">India · Agricultural origin</p>
          </div>
          <div className="mt-6 overflow-hidden md:absolute md:-bottom-16 md:right-0 md:mt-0 md:w-[42%]" data-clip>
            <img
              src="/images/detail.webp"
              alt="Young crop leaves in warm side light, close to the soil"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div className="h-16 md:h-24" />
    </section>
  )
}
