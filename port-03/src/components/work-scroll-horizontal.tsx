"use client"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export function WorkScrollHorizontal({
  header,
  children,
}: {
  header: ReactNode
  children: ReactNode
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  // Measure horizontal distance from the first card to the last card
  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current
      if (!track) return
      const last = track.lastElementChild as HTMLElement | null
      if (last) {
        const parentWidth = track.parentElement?.clientWidth ?? window.innerWidth
        const maxScroll = Math.max(0, last.offsetLeft + last.offsetWidth - parentWidth)
        setDistance(maxScroll)
      }
    }

    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])

  const x = useTransform(scrollYProgress, (p) => -p * distance)

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        height: "300vh",
        background: "var(--paper)",
      }}
    >
      <div
        className="h-work"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          minHeight: "560px",
          overflow: "hidden",
        }}
      >
        {header}
        <div className="rail" style={{ overflow: "visible" }}>
          <motion.div
            ref={trackRef}
            className="rail-track"
            style={{ x }}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
