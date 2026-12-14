import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { mountScrollAnimations } from "../animations/gsapAnimations"

export function ScrollEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTriggerRefresh()
    }, 80)
    const cleanup = mountScrollAnimations()
    return () => {
      window.clearTimeout(timer)
      cleanup()
    }
  }, [pathname])

  return null
}

function ScrollTriggerRefresh() {
  window.dispatchEvent(new Event("resize"))
}
