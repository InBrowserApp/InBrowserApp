"use client"

import { useEffect, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Check, Copy, TriangleAlert } from "@workspace/ui/icons"

type ToolCopyButtonProps = Readonly<{
  value: string | (() => string)
  html?: string | (() => string)
  copyLabel: string
  copiedLabel: string
  failedLabel?: string
  ariaLabel?: string
  className?: string
  disabled?: boolean
  size?: "default" | "sm" | "icon-sm"
  variant?: "default" | "outline" | "secondary" | "ghost"
}>

export function canCopyHtml() {
  return (
    typeof ClipboardItem === "function" &&
    typeof navigator.clipboard?.write === "function"
  )
}

function ToolCopyButton({
  ariaLabel,
  className,
  value,
  html,
  copyLabel,
  copiedLabel,
  failedLabel = copyLabel,
  disabled = false,
  size = "sm",
  variant = "outline",
}: ToolCopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
  const copied = status === "copied"
  const statusLabel = copied
    ? copiedLabel
    : status === "failed"
      ? failedLabel
      : copyLabel

  useEffect(() => {
    if (status === "idle") {
      return
    }

    const timeout = window.setTimeout(() => {
      setStatus("idle")
    }, 1200)

    return () => {
      window.clearTimeout(timeout)
    }
  }, [status])

  const empty = typeof value === "string" && value.length === 0

  async function handleCopy() {
    if (disabled || empty) {
      return
    }

    try {
      const text = typeof value === "function" ? value() : value
      if (!text) return
      if (html && canCopyHtml()) {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": new Blob([text], { type: "text/plain" }),
            "text/html": new Blob(
              [typeof html === "function" ? html() : html],
              { type: "text/html" }
            ),
          }),
        ])
      } else {
        await navigator.clipboard.writeText(text)
      }
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      aria-label={
        ariaLabel
          ? status !== "idle"
            ? `${statusLabel}: ${ariaLabel}`
            : ariaLabel
          : undefined
      }
      className={className}
      disabled={disabled || empty}
      onClick={() => {
        void handleCopy()
      }}
    >
      {copied ? (
        <Check data-icon="inline-start" />
      ) : status === "failed" && size === "icon-sm" ? (
        <TriangleAlert data-icon="inline-start" className="text-destructive" />
      ) : (
        <Copy data-icon="inline-start" />
      )}
      <span
        aria-atomic="true"
        aria-live="polite"
        className={size === "icon-sm" ? "sr-only" : undefined}
      >
        {statusLabel}
      </span>
    </Button>
  )
}

export { ToolCopyButton }
