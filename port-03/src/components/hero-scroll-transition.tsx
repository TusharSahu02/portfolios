"use client"

import { useRef, type ReactNode } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function HeroScrollTransition({
  hero,
  next,
}: {
  hero: ReactNode
  next: ReactNode
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const nextRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const heroEl = heroRef.current
      const nextEl = nextRef.current
      if (!heroEl || !nextEl) return

      gsap.set(heroEl, { y: "0%", scale: 1, rotation: 0 })
      gsap.set(nextEl, { y: "100%", scale: 1, rotation: 0 })

      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".sticky-cards",
          start: "top top",
          end: () => `+=${window.innerHeight}`,
          pin: true,
          scrub: 0.5,
          pinSpacing: true,
        },
      })

      scrollTimeline.to(
        heroEl,
        {
          scale: 0.7,
          rotation: 5,
          duration: 1,
          ease: "none",
        },
        0
      )

      scrollTimeline.to(
        nextEl,
        {
          y: "0%",
          duration: 1,
          ease: "none",
        },
        0
      )

      const resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh()
      })

      if (containerRef.current) {
        resizeObserver.observe(containerRef.current)
      }

      return () => {
        resizeObserver.disconnect()
        scrollTimeline.kill()
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
      }
    },
    { scope: containerRef }
  )

  return (
    <div
      ref={containerRef}
      style={{ position: "relative", width: "100%", background: "var(--paper)" }}
    >
      <div
        className="sticky-cards"
        style={{
          position: "relative",
          width: "100%",
          height: "100dvh",
          minHeight: "560px",
          overflow: "hidden",
        }}
      >
        <div
          ref={heroRef}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            overflow: "hidden",
            borderRadius: "24px",
            willChange: "transform",
            zIndex: 1,
          }}
        >
          {hero}
        </div>

        <div
          ref={nextRef}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            overflow: "hidden",
            borderRadius: "28px 28px 0 0",
            background: "#fff",
            transform: "translateY(100%)",
            willChange: "transform",
            zIndex: 2,
          }}
        >
          {next}
        </div>
      </div>
    </div>
  )
}
