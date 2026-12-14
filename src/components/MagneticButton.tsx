import type { MouseEvent, ReactNode } from "react"
import { Link } from "react-router-dom"

type MagneticButtonProps = {
  children: ReactNode
  className?: string
  to?: string
  href?: string
  onClick?: () => void
  type?: "button" | "submit"
  variant?: "gold" | "ghost" | "forest" | "line"
  external?: boolean
}

const variants: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
  gold: "bg-gold text-ink hover:bg-white",
  ghost: "border border-white/45 text-white hover:bg-white hover:text-forest",
  forest: "bg-forest text-cream hover:bg-forest-deep",
  line: "border border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-cream",
}

export function MagneticButton({
  children,
  className = "",
  to,
  href,
  onClick,
  type = "button",
  variant = "gold",
  external = false,
}: MagneticButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] transition duration-300 will-change-transform ${variants[variant]} ${className}`

  const onMove = (event: MouseEvent<HTMLElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const x = event.clientX - (rect.left + rect.width / 2)
    const y = event.clientY - (rect.top + rect.height / 2)
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`
  }

  const onLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = ""
  }

  if (to) {
    return (
      <Link to={to} className={classes} onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick}>
      {children}
    </button>
  )
}
