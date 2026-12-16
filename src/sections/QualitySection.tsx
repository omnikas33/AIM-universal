import { Gem, Globe2, Leaf } from "lucide-react"
import { useI18n } from "../i18n"

const icons = [Leaf, Gem, Globe2]

export function QualitySection() {
  const { copy } = useI18n()
  return (
    <section className="border-y border-forest/10 bg-white text-ink" aria-labelledby="values-heading">
      <h2 id="values-heading" className="sr-only">
        {copy.values.title}
      </h2>
      <div className="mx-auto grid max-w-[1440px] md:grid-cols-3">
        {copy.values.items.map((value, index) => {
          const Icon = icons[index]
          return (
            <article
              key={value.title}
              className={`px-8 py-14 md:px-10 ${index > 0 ? "md:border-l md:border-forest/10" : ""}`}
            >
              <Icon className="h-7 w-7 text-natural" strokeWidth={1.3} />
              <p className="mt-8 font-serif text-sm tracking-[0.24em] text-gold-deep">0{index + 1}</p>
              <h3 className="display mt-2 text-4xl md:text-5xl">{value.title}</h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{value.copy}</p>
            </article>
          )
        })}
      </div>
      <p className="mx-auto max-w-[1440px] px-8 pb-10 text-xs leading-relaxed text-muted md:px-10">
        {copy.values.note}
      </p>
    </section>
  )
}
