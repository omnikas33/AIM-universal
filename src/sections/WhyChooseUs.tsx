import { Handshake, Layers, MessagesSquare, Sprout, Trees, Wheat } from "lucide-react"
import { whyItems } from "../data/site"
import { Reveal } from "../components/Reveal"

const icons = [Sprout, Wheat, Layers, Handshake, MessagesSquare, Trees]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-cream text-ink">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 lg:py-32">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-natural">
              <span className="text-gold-deep">04</span>
              <span className="mx-3 text-gold/80">/</span>
              Partnership
            </p>
            <h2 className="display mt-5 text-[clamp(2.7rem,5vw,4.6rem)]">Why Global Buyers Choose Us</h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <p className="max-w-md text-lg leading-relaxed text-muted">
              Six ways of working. No awards, years, or certificates are claimed here — only the standard we hold the
              conversation to.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <ul className="grid gap-px bg-forest/10 sm:grid-cols-2 lg:col-span-8">
            {whyItems.map((item, index) => {
              const Icon = icons[index]
              return (
                <li key={item.title} className="group bg-cream p-7 transition duration-300 hover:bg-forest hover:text-cream md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-serif text-4xl text-gold">{String(index + 1).padStart(2, "0")}</span>
                    <Icon className="h-5 w-5 text-natural transition group-hover:text-gold" strokeWidth={1.4} />
                  </div>
                  <h3 className="mt-6 font-display text-[1.7rem] leading-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted group-hover:text-cream/75">{item.copy}</p>
                </li>
              )
            })}
          </ul>
          <div className="lg:col-span-4">
            <div className="overflow-hidden lg:sticky lg:top-28" data-clip>
              <img
                src="/images/rows.webp"
                alt="Sunlit rows of a green crop stretching toward a tree line"
                data-parallax
                className="aspect-[4/5] w-full scale-110 object-cover"
                loading="lazy"
              />
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-muted">The work starts in the field.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
