import { useEffect, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  ImageIcon,
} from "@workspace/ui/icons"
import type { Messages } from "./notation"

const formats = ["png", "svg", "pdf"] as const
type Output = (typeof formats)[number] | "image" | "latex"

type Feedback =
  | { source: string; copied: "image" | "latex"; error?: never }
  | { source: string; copied?: never; error: string }

export function OutputActions({
  latex,
  messages: m,
  ready,
}: {
  latex: string
  messages: Omit<Messages, "guide">
  ready: boolean
}) {
  const [busy, setBusy] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const { copied, error } = feedback?.source === latex ? feedback : {}
  const canExport = ready && !busy && !!latex
  const canCopyImage =
    ready &&
    !!navigator.clipboard?.write &&
    typeof ClipboardItem !== "undefined"

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setFeedback(null), 1600)
    return () => window.clearTimeout(timer)
  }, [copied, feedback])

  async function output(kind: Output) {
    setBusy(true)
    setFeedback(null)
    try {
      if (kind === "latex") {
        await navigator.clipboard.writeText(latex)
        setFeedback({ source: latex, copied: kind })
        return
      }

      const exportModule = import("./export")
      if (kind === "image") {
        const png = exportModule.then(({ exportEquation }) =>
          exportEquation(latex, "png")
        )
        // Call write during the click. Safari requires transient activation.
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": png }),
        ])
        setFeedback({ source: latex, copied: kind })
        return
      }

      const { exportEquation, download } = await exportModule
      const blob = await exportEquation(latex, kind)
      download(blob, `equation.${kind}`)
    } catch {
      setFeedback({
        source: latex,
        error:
          kind === "latex" || kind === "image" ? m.copyError : m.exportError,
      })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-border/70 bg-muted/30 px-3 py-3 sm:px-5">
      <Button
        variant="outline"
        size="lg"
        disabled={!canExport}
        onClick={() => void output("latex")}
      >
        {copied === "latex" ? (
          <Check data-icon="inline-start" />
        ) : (
          <Copy data-icon="inline-start" />
        )}
        {copied === "latex" ? m.copied : m.copyLatex}
      </Button>
      {canCopyImage && (
        <Button
          variant="outline"
          size="lg"
          disabled={!canExport}
          onClick={() => void output("image")}
        >
          {copied === "image" ? (
            <Check data-icon="inline-start" />
          ) : (
            <ImageIcon data-icon="inline-start" />
          )}
          {copied === "image" ? m.copied : m.copyImage}
        </Button>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className="ms-auto" size="lg" disabled={!canExport}>
            <Download data-icon="inline-start" />
            {m.download}
            <ChevronDown data-icon="inline-end" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {formats.map((format) => (
            <DropdownMenuItem key={format} onSelect={() => void output(format)}>
              {format.toUpperCase()}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <div
        role="status"
        className={error ? "basis-full text-sm text-destructive" : "sr-only"}
      >
        {error || (copied ? m.copied : "")}
      </div>
    </div>
  )
}
