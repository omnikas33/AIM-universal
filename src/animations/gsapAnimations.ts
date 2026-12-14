import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function mountScrollAnimations() {
  const mm = gsap.matchMedia()

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: "inset(12% 8% 12% 8%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%" },
        },
      )
    })

    if (window.matchMedia("(min-width: 768px)").matches) {
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        )
      })
    }

    gsap.utils.toArray<SVGGeometryElement>("[data-draw]").forEach((path) => {
      const length = path.getTotalLength()
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: { trigger: path, start: "top 84%" },
      })
    })
  })

  requestAnimationFrame(() => ScrollTrigger.refresh())

  return () => mm.revert()
}
