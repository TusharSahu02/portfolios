"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"

function getRouteLabel(pathname: string): string {
  if (!pathname || pathname === "/") return "HOME"
  const clean = pathname.replace(/^\/+|\/+$/g, "")
  const segment = clean.split("/")[0] || "HOME"
  return segment.replace(/[-_]+/g, " ").toUpperCase()
}

export function PageTransitionCurtain() {
  const pathname = usePathname()
  const prevPathname = useRef(pathname)
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState("")

  useEffect(() => {
    // Only trigger when the route actually changes, never on initial load
    if (prevPathname.current === pathname) return
    prevPathname.current = pathname

    setLabel(getRouteLabel(pathname))
    setVisible(true)

    const timer = window.setTimeout(() => {
      setVisible(false)
    }, 1050)

    return () => window.clearTimeout(timer)
  }, [pathname])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={pathname}
          className="curtain"
          style={{ visibility: "visible", pointerEvents: "auto" }}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {label}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
