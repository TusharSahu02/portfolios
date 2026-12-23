"use client"

import { useCallback, useState } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react"

import {
  Dimension,
  DimensionExtensionLine,
  DimensionLine,
} from "@/components/dimension"

const VIEWBOX_WIDTH = 994

function LogotypeShapes({
  className,
  fill,
  strokeWidth,
}: {
  className?: string
  fill?: string
  strokeWidth?: number
}) {
  return (
    <g className={className} fill={fill} strokeWidth={strokeWidth}>
      {/* t */}
      <rect x="33" y="1" width="32" height="256" />
      <rect x="1" y="65" width="128" height="32" />
      <rect x="33" y="225" width="96" height="32" />

      {/* u */}
      <rect x="161" y="65" width="32" height="160" />
      <rect x="193" y="225" width="64" height="32" />
      <rect x="257" y="65" width="32" height="192" />

      {/* s */}
      <rect x="353" y="65" width="96" height="32" />
      <rect x="321" y="97" width="32" height="32" />
      <rect x="353" y="129" width="64" height="32" />
      <rect x="417" y="161" width="32" height="64" />
      <rect x="321" y="225" width="96" height="32" />

      {/* h */}
      <rect x="481" y="1" width="32" height="256" />
      <rect x="513" y="65" width="96" height="32" />
      <rect x="609" y="97" width="32" height="160" />

      {/* a */}
      <rect x="705" y="65" width="96" height="32" />
      <rect x="673" y="97" width="32" height="128" />
      <rect x="705" y="129" width="96" height="32" />
      <rect x="801" y="65" width="32" height="192" />
      <rect x="705" y="225" width="96" height="32" />

      {/* r */}
      <rect x="865" y="65" width="32" height="192" />
      <rect x="897" y="65" width="64" height="32" />
      <rect x="961" y="97" width="32" height="32" />
    </g>
  )
}

export function SiteFooterInteractiveLogotype() {
  const shouldReduceMotion = useReducedMotion()

  const gradientX1Raw = useMotionValue(0.5)
  const gradientX1 = useSpring(
    useTransform(gradientX1Raw, [0, 1], [0, VIEWBOX_WIDTH]),
    {
      stiffness: 150,
      damping: 25,
    }
  )

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return

    const containerRect = event.currentTarget.getBoundingClientRect()
    gradientX1Raw.set(
      (event.clientX - containerRect.left) / containerRect.width
    )
  }

  const handleMouseLeave = () => {
    if (shouldReduceMotion) return
    gradientX1Raw.set(0.5)
  }

  return (
    <>
      <div className="screen-line-top screen-line-bottom after:z-1 after:bg-foreground/15">
        <div
          className="overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex w-full translate-y-[37.5%] items-center justify-center">
            <svg
              className="container size-full"
              viewBox={`0 0 ${VIEWBOX_WIDTH} 258`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="tushar"
            >
              <LogotypeShapes fill="url(#logotype-hatch)" />
              {/* Clears the hatch under the translucent outline */}
              <LogotypeShapes
                className="stroke-background"
                fill="none"
                strokeWidth={2}
              />
              <LogotypeShapes fill="url(#logotype-gradient)" />
              <LogotypeShapes
                className="stroke-foreground/10"
                fill="none"
                strokeWidth={2}
              />
              <defs>
                <pattern
                  id="logotype-hatch"
                  x="1"
                  y="1"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    className="stroke-line"
                    d="M-1 1l2-2M0 8l8-8M7 9l2-2"
                    strokeWidth="1"
                  />
                </pattern>

                <motion.linearGradient
                  id="logotype-gradient"
                  x1={gradientX1}
                  y1="1"
                  x2={VIEWBOX_WIDTH / 2}
                  y2="257"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop
                    offset="0.625"
                    stopColor="var(--foreground)"
                    stopOpacity="0"
                  />
                  <stop offset="1" stopColor="var(--foreground)" />
                </motion.linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 left-1/2 hidden h-px w-[50%] max-w-full -translate-x-1/2 dark:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(255, 255, 255, 0) 0%, rgba(228, 228, 231, 0.3) 50%, rgba(0, 0, 0, 0) 100%)",
          }}
          aria-hidden
        />
      </div>

      <LogotypeWidthDimension />
    </>
  )
}

function LogotypeWidthDimension() {
  const [width, setWidth] = useState(VIEWBOX_WIDTH)

  const measureRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.borderBoxSize[0].inlineSize))
    })
    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <Dimension ref={measureRef} className="relative container mx-auto h-8">
      <DimensionExtensionLine className="top-1 bottom-0 left-0" />
      <DimensionExtensionLine className="top-1 right-0 bottom-0" />

      <DimensionLine className="absolute inset-x-0 bottom-0">
        {width}
      </DimensionLine>
    </Dimension>
  )
}
