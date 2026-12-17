import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

let registered = false

export function getScrollTrigger() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }
  return ScrollTrigger
}

/** Recalculate pinned/scroll-driven sections after async content changes size. */
export function refreshScrollTriggers() {
  if (typeof window === "undefined") return
  const ScrollTrigger = getScrollTrigger()
  requestAnimationFrame(() => ScrollTrigger.refresh())
}
