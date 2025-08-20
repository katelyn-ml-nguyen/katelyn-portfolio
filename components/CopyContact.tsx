"use client"

import { useState } from "react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

type ContactType = "phone" | "email"

interface CopyContactProps {
  value: string
  type: ContactType
}

export function CopyContact({ value, type }: CopyContactProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const href = type === "phone" ? `tel:${value}` : `mailto:${value}`
  // const compName = type === "phone" ? "phone number" : "email"

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href={href}
            onClick={handleCopy}
            className="text-sm text-muted-foreground hover:hover:text-cyan-600 dark:text-white dark:hover:text-cyan-300 transition-colors cursor-pointer"
          >
            {copied ? "Copied!" : value}
          </a>
        </TooltipTrigger>
        <TooltipContent side="top" align="center">
          Click to copy!
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
