"use client"

import { useEffect, type RefObject } from "react"
import gsap from "gsap"
import Lenis from "lenis"
import { getScrollTrigger, refreshScrollTriggers } from "@/lib/scroll-trigger"

interface UseBookFlipRefs {
  sceneRef: RefObject<HTMLDivElement | null>
  bookRef: RefObject<HTMLDivElement | null>
  hintRef: RefObject<HTMLParagraphElement | null>
  /** Change this when async content above the scene can change page height. */
  refreshKey?: string | number
}

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

/** Base page size from globals.css; scaling uses CSS vars, not transforms. */
const BASE_PW = 520
const BASE_PH = 660

/**
 * Direct port of the original script.js: Lenis smooth scroll + GSAP
 * ScrollTrigger pinning drive a 3D page-flip animation. Desktop pins the
 * full spread and flips each `.leaf`; mobile collapses every face into a
 * full-screen page and flips one at a time (see globals.css @media block).
 */
export function useBookFlip({ sceneRef, bookRef, hintRef, refreshKey }: UseBookFlipRefs) {
  useEffect(() => {
    const ScrollTrigger = getScrollTrigger()

    const scene = sceneRef.current
    const book = bookRef.current
    const hint = hintRef.current
    if (!scene || !book) return

    const root = document.documentElement

    // ---------- Smooth scrolling via Lenis ----------
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    lenis.on("scroll", ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // ---------- Inject lighting overlays into each leaf ----------
    const leaves = Array.from(book.querySelectorAll<HTMLElement>(".leaf"))
    const shades: HTMLDivElement[] = []
    leaves.forEach((leaf) => {
      const shade = document.createElement("div")
      shade.className = "leaf__shade"
      shade.style.cssText =
        "position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:5;"
      leaf.appendChild(shade)
      shades.push(shade)
    })

    const N = leaves.length

    function applyFlip(progress: number) {
      for (let i = 0; i < N; i++) {
        const leaf = leaves[i]
        const local = clamp(progress * N - i)
        leaf.style.transform = `rotateY(${-180 * local}deg)`

        let z: number
        if (local <= 0) z = N - i
        else if (local >= 1) z = N + i
        else z = 2 * N + 5
        leaf.style.zIndex = String(z)

        const shade = shades[i]
        if (shade)
          shade.style.opacity = (Math.sin(local * Math.PI) * 0.45).toFixed(3)
      }
    }

    function fitBook() {
      const s = Math.min(
        (window.innerWidth * 0.92) / (BASE_PW * 2),
        (window.innerHeight * 0.9) / BASE_PH
      )
      const scale = Math.min(s, 1.2)
      root.style.setProperty("--pw", `${(BASE_PW * scale).toFixed(2)}px`)
      root.style.setProperty("--ph", `${(BASE_PH * scale).toFixed(2)}px`)
      ScrollTrigger.refresh()
    }

    function resetBookSize() {
      root.style.removeProperty("--pw")
      root.style.removeProperty("--ph")
      ScrollTrigger.refresh()
    }

    const mm = gsap.matchMedia()

    mm.add("(min-width: 769px)", () => {
      fitBook()
      applyFlip(0)
      window.addEventListener("resize", fitBook)

      const st = ScrollTrigger.create({
        trigger: scene,
        start: "top top",
        end: () => "+=" + (N + 0.6) * window.innerHeight,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          applyFlip(self.progress)
          if (hint) hint.style.opacity = self.progress > 0.02 ? "0" : "1"
        },
      })

      return () => {
        st.kill()
        window.removeEventListener("resize", fitBook)
        resetBookSize()
        leaves.forEach((leaf, i) => {
          leaf.style.transform = ""
          leaf.style.zIndex = ""
          const shade = shades[i]
          if (shade) shade.style.opacity = ""
        })
      }
    })

    mm.add("(max-width: 768px)", () => {
      // Cover (page--left-base) becomes page 0 on mobile too, then flips
      // away like any other page since there's no side-by-side spread.
      const leftBase = book!.querySelector<HTMLElement>(
        ".page--left-base .face"
      )
      const pages = Array.from(
        book!.querySelectorAll<HTMLElement>(".leaf__face")
      )
      if (leftBase) pages.unshift(leftBase)
      const rightBase = document.querySelector<HTMLElement>(
        ".page--right-base .face"
      )
      if (rightBase) pages.push(rightBase)
      const M = pages.length
      const F = M - 1

      pages.forEach((p, i) => {
        p.style.zIndex = String(M - i)
        p.style.transform = "rotateY(0deg)"
      })

      function applyFlipMobile(progress: number) {
        for (let i = 0; i < M; i++) {
          if (i >= F) {
            pages[i].style.transform = "rotateY(0deg)"
            continue
          }
          const local = clamp(progress * F - i)
          pages[i].style.transform = `rotateY(${-180 * local}deg)`
        }
      }

      applyFlipMobile(0)

      const stM = ScrollTrigger.create({
        trigger: scene,
        start: "top top",
        end: () => "+=" + (F + 0.6) * window.innerHeight,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          applyFlipMobile(self.progress)
          if (hint) hint.style.opacity = self.progress > 0.02 ? "0" : "1"
        },
      })

      return () => {
        stM.kill()
        pages.forEach((p) => {
          p.style.transform = ""
          p.style.zIndex = ""
        })
      }
    })

    const onLoad = () => refreshScrollTriggers()
    window.addEventListener("load", onLoad)

    return () => {
      window.removeEventListener("load", onLoad)
      mm.revert()
      gsap.ticker.remove(raf)
      lenis.destroy()
      shades.forEach((shade) => shade.remove())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (refreshKey === undefined) return
    refreshScrollTriggers()
  }, [refreshKey])
}
