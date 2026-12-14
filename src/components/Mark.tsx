export function Mark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 42V17" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <path d="M24 29c-6.2-1.4-12.2-6.2-10.6-14.2 5.2 1.4 9.2 6.6 10.6 14.2Z" fill="#A8C95A" />
      <path d="M24 24.5c6.4-2.2 13.4-4.4 12.2-12.4-6.2 1.2-10.8 6.2-12.2 12.4Z" fill="#E9C735" />
    </svg>
  )
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const color = tone === "light" ? "text-white" : "text-forest"
  return (
    <span className={`flex items-center gap-3 ${color}`}>
      <Mark className="h-11 w-11 shrink-0" />
      <span className="leading-none">
        <span className="block font-display text-[15px] tracking-[0.16em]">AIM UNIVERSAL</span>
        <span className={`mt-1 block text-[10px] tracking-[0.34em] ${tone === "light" ? "text-white/70" : "text-natural"}`}>
          LLP
        </span>
      </span>
    </span>
  )
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.12h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2Zm5.76 13.91c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.41-.14-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.24-.26.64-.38.85-.38h.61c.2 0 .46-.07.72.55.26.64.9 2.2.98 2.36.08.16.13.35.03.56-.1.21-.15.35-.3.53-.15.19-.31.42-.44.56-.15.16-.3.33-.13.64.17.31.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.37 1.46.3.14.48.12.66-.07.18-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.28.1 1.75.82 2.05.97.3.15.5.22.57.34.08.13.08.74-.16 1.42Z"
      />
    </svg>
  )
}

export function LeafGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 64" className={className} aria-hidden="true">
      <path d="M20 62C20 40 18 28 20 8" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M20 34c-8-2-16-8-14-18 8 2 12 10 14 18Z" fill="currentColor" opacity="0.85" />
      <path d="M20 26c8-3 16-6 14-16-8 2-12 8-14 16Z" fill="currentColor" />
    </svg>
  )
}
