import { Reveal } from "../components/Reveal"
import { useI18n } from "../i18n"

export function About() {
  const { copy } = useI18n()
  return (
    <section id="about" className="bg-cream text-ink">
      <div className="mx-auto grid max-w-[1440px] items-end gap-14 px-6 py-24 md:px-10 lg:grid-cols-12 lg:gap-16 lg:py-36">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-natural">
            <span className="text-gold-deep">01</span>
            <span className="mx-3 text-gold/80">/</span>
            {copy.about.kicker}
          </p>
          <h2 className="display mt-5 text-[clamp(2.7rem,5vw,4.6rem)]">
            {copy.about.title1}
            <br />
            {copy.about.title2}
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">{copy.about.body}</p>
          <p className="mt-5 max-w-md leading-relaxed text-muted">{copy.about.portfolio}</p>
          <p className="mt-10 border-l border-gold pl-5 font-serif text-[1.7rem] italic leading-snug text-forest">
            {copy.about.pull}
          </p>
        </Reveal>

        <div className="relative lg:col-span-7">
          <div className="relative overflow-hidden" data-clip>
            <img
              src="/images/about.webp"
              alt={copy.about.fieldAlt}
              data-parallax
              className="aspect-[4/5] w-full scale-110 object-cover object-[center_62%] md:aspect-[5/4]"
              loading="lazy"
            />
          </div>
          <div className="relative z-10 -mt-16 ml-4 max-w-xs bg-forest px-6 py-6 text-cream md:absolute md:-left-10 md:bottom-10 md:ml-0">
            <p className="font-serif text-2xl italic leading-snug">{copy.about.caption}</p>
            <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-gold">{copy.about.origin}</p>
          </div>
          <div className="mt-6 overflow-hidden md:absolute md:-bottom-16 md:right-0 md:mt-0 md:w-[42%]" data-clip>
            <img
              src="/images/detail.webp"
              alt={copy.about.detailAlt}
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
