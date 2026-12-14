import { Eye, Target } from "lucide-react"
import { Reveal } from "../components/Reveal"

export function VisionMission() {
  return (
    <section id="vision" className="bg-forest text-cream">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
        <div className="px-6 py-24 md:px-10 lg:py-32">
          <Reveal>
            <p className="eyebrow text-gold">
              <span>03</span>
              <span className="mx-3 text-gold/60">/</span>
              Purpose
            </p>
            <h2 className="display mt-5 text-[clamp(2.7rem,5vw,4.5rem)]">Our Vision & Mission</h2>
            <p className="mt-6 font-serif text-3xl italic text-leaf">Growing Together for a Better Tomorrow.</p>
          </Reveal>

          <div className="mt-14 space-y-12">
            <Reveal>
              <article className="grid grid-cols-[auto_1fr] gap-5">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Eye className="h-6 w-6" strokeWidth={1.4} />
                </span>
                <div>
                  <span className="mb-4 block h-px w-14 bg-gold" />
                  <h3 className="font-display text-3xl">Our Vision</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-cream/80">
                    To be a globally trusted Indian exporter of agricultural products, known for quality, integrity and
                    sustainable growth.
                  </p>
                </div>
              </article>
            </Reveal>
            <Reveal>
              <article className="grid grid-cols-[auto_1fr] gap-5">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Target className="h-6 w-6" strokeWidth={1.4} />
                </span>
                <div>
                  <span className="mb-4 block h-px w-14 bg-gold" />
                  <h3 className="font-display text-3xl">Our Mission</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-cream/80">
                    To connect Indian farmers with international markets by delivering high-quality agricultural products,
                    promoting sustainable farming and building long-term partnerships.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>

        <div className="relative min-h-[460px] lg:min-h-full">
          <img
            src="/images/seedling.webp"
            alt="An open hand holding a young seedling and a little soil"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/25 to-transparent" />
          <svg
            viewBox="0 0 140 220"
            className="absolute bottom-8 right-8 h-48 w-32 text-gold"
            aria-hidden="true"
          >
            <path data-draw d="M70 208 C70 160 68 120 70 62" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path
              data-draw
              d="M70 128 C46 116 24 92 30 62 C52 72 66 100 70 128"
              fill="none"
              stroke="#A8C95A"
              strokeWidth="1.4"
            />
            <path
              data-draw
              d="M70 104 C98 88 122 66 114 38 C90 50 74 78 70 104"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
