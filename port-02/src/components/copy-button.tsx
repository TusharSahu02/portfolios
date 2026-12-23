"use client"

import { useState } from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export type CopyButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "onClick"
> & {
  value: string
  onCopySuccess?: (copiedValue: string) => void
  onCopyError?: (error: unknown) => void
}

export function CopyButton({
  value,
  onCopySuccess,
  onCopyError,
  children,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      onCopySuccess?.(value)
      setTimeout(() => setCopied(false), 1500)
    } catch (error) {
      onCopyError?.(error)
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={handleCopy}
      aria-label="Copy"
      {...props}
    >
      {children ?? (copied ? <CheckIcon /> : <CopyIcon />)}
    </Button>
  )
}
