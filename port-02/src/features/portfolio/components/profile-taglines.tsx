"use client"

import { useEffect, useState } from "react"

export function ProfileTaglines({
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "ref"> & {
  children: string[]
}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (children.length <= 1) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % children.length)
    }, 3000)
    return () => clearInterval(id)
  }, [children.length])

  return (
    <div {...props}>
      <p className="font-mono text-sm text-balance text-muted-foreground transition-opacity duration-300">
        {children[index] ?? ""}
      </p>
    </div>
  )
}
