"use client"

import { useEffect, useId, useRef } from "react"
import type { Transition } from "motion/react"
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import { metalClickSound } from "@/lib/soundcn/metal-click"
import { useSound } from "@/hooks/soundcn/use-sound"

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
}

const COS30 = Math.cos(Math.PI / 6)
const SIN30 = 0.5
const EXTRUDE_Y = 26

type Box3D = {
  x: number
  y: number
  w: number
  h: number
}

// Isometric projection helper mapping (x, y) on the 512x256 TS grid to SVG space
// Runs from bottom-left (T) up toward top-right (S) along the -30° isometric plane
function iso(x: number, y: number, z = 0) {
  const ox = 32
  const oy = 237
  const scale = 0.74
  const sx = ox + (x + y) * COS30 * scale
  const sy = oy + (y - x) * SIN30 * scale - z
  return `${sx.toFixed(1)},${sy.toFixed(1)}`
}

function isoBox(b: Box3D) {
  const x0 = b.x
  const y0 = b.y
  const x1 = b.x + b.w
  const y1 = b.y + b.h

  const top = `M${iso(x0, y0, EXTRUDE_Y)}L${iso(x1, y0, EXTRUDE_Y)}L${iso(x1, y1, EXTRUDE_Y)}L${iso(x0, y1, EXTRUDE_Y)}Z`
  const frontLeft = `M${iso(x0, y0, EXTRUDE_Y)}L${iso(x0, y1, EXTRUDE_Y)}L${iso(x0, y1, 0)}L${iso(x0, y0, 0)}Z`
  const frontRight = `M${iso(x0, y1, EXTRUDE_Y)}L${iso(x1, y1, EXTRUDE_Y)}L${iso(x1, y1, 0)}L${iso(x0, y1, 0)}Z`
  return { top, left: frontLeft, right: frontRight }
}

// TS block mark geometry (matching src/components/tusharsahu-mark.tsx)
const T_BOXES: Box3D[] = [
  { x: 0, y: 0, w: 224, h: 64 },
  { x: 80, y: 64, w: 64, h: 192 },
]

const S_BOXES: Box3D[] = [
  { x: 288, y: 0, w: 224, h: 64 },
  { x: 288, y: 64, w: 64, h: 64 },
  { x: 352, y: 96, w: 128, h: 64 },
  { x: 448, y: 128, w: 64, h: 64 },
  { x: 288, y: 192, w: 224, h: 64 },
]

export function TusharSahuMarkIsometric() {
  const id = useId()
  const ids = {
    facePattern: `ts-face-pattern-${id}`,
    faceFill: `ts-face-fill-${id}`,
    stroke: `ts-stroke-${id}`,
    radialGradient: `ts-radial-gradient-${id}`,
  }

  const ref = useRef<SVGSVGElement>(null)
  const [play] = useSound(metalClickSound)
  const shouldReduceMotion = useReducedMotion()
  const isInView = useInView(ref, { margin: "80px" })

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  const cx = useSpring(useTransform(mouseX, [0, 1], [0, 556]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  const cy = useSpring(useTransform(mouseY, [0, 1], [0, 354]), {
    stiffness: 300,
    damping: 30,
    mass: 0.1,
  })

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return
    if (window.matchMedia("(hover: none)").matches) return

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [shouldReduceMotion, isInView, mouseX, mouseY])

  return (
    <motion.svg
      ref={ref}
      className="h-auto w-full touch-manipulation overflow-hidden [--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [--stroke:color-mix(in_oklab,var(--foreground)_16%,var(--background))]"
      viewBox="0 0 556 354"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TS"
      initial="normal"
      whileTap="pressed"
      onTap={() => play()}
    >
      <defs>
        <pattern
          id={ids.facePattern}
          x="0"
          y="0"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2 -2M0 10l10 -10M9 11l2 -2"
            stroke="var(--pattern)"
            strokeWidth="1"
          />
        </pattern>

        <linearGradient id={ids.faceFill} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--foreground)" stopOpacity="0.06" />
          <stop offset="100%" stopColor="var(--foreground)" stopOpacity="0.01" />
        </linearGradient>

        <motion.radialGradient
          id={ids.radialGradient}
          gradientUnits="userSpaceOnUse"
          cx={cx}
          cy={cy}
          r={180}
        >
          <stop offset="0%" stopColor="var(--foreground)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="var(--stroke)" stopOpacity="1" />
        </motion.radialGradient>
      </defs>

      {/* Construction lines */}
      <g
        className="stroke-(--stroke)"
        strokeDasharray="4 4"
        strokeWidth="1"
        opacity="0.6"
      >
        <line x1="0" y1="30" x2="556" y2="351" />
        <line x1="556" y1="20" x2="0" y2="341" />
      </g>

      {/* T block */}
      <motion.g
        variants={{
          normal: { y: 0 },
          pressed: { y: 6 },
        }}
        transition={transition}
      >
        {T_BOXES.map((box, i) => {
          const { top, left, right } = isoBox(box)
          return (
            <g key={`t-${i}`}>
              <path
                d={left}
                fill="var(--background)"
                stroke={`url(#${ids.radialGradient})`}
                strokeWidth="1.2"
              />
              <path
                d={right}
                fill="var(--background)"
                stroke={`url(#${ids.radialGradient})`}
                strokeWidth="1.2"
              />
              <path
                d={top}
                fill={`url(#${ids.facePattern})`}
                stroke={`url(#${ids.radialGradient})`}
                strokeWidth="1.2"
              />
              <path d={top} fill={`url(#${ids.faceFill})`} />
            </g>
          )
        })}
      </motion.g>

      {/* S block */}
      <motion.g
        variants={{
          normal: { y: 0 },
          pressed: { y: 6 },
        }}
        transition={transition}
      >
        {S_BOXES.map((box, i) => {
          const { top, left, right } = isoBox(box)
          return (
            <g key={`s-${i}`}>
              <path
                d={left}
                fill="var(--background)"
                stroke={`url(#${ids.radialGradient})`}
                strokeWidth="1.2"
              />
              <path
                d={right}
                fill="var(--background)"
                stroke={`url(#${ids.radialGradient})`}
                strokeWidth="1.2"
              />
              <path
                d={top}
                fill={`url(#${ids.facePattern})`}
                stroke={`url(#${ids.radialGradient})`}
                strokeWidth="1.2"
              />
              <path d={top} fill={`url(#${ids.faceFill})`} />
            </g>
          )
        })}
      </motion.g>
    </motion.svg>
  )
}
