import { useEffect, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import { Check, ChevronDown, Download, ImageIcon } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { exportPng } from "@workspace/ui/lib/svg-to-png"
import type { Messages } from "./types"

export function ExportActions({
  messages,
  preview,
}: Readonly<{
  messages: Messages
  preview: { latex: string; svg: string; src: string } | null
}>) {
  const [exportStatus, setExportStatus] = useState<
    "idle" | "busy" | "copied" | "copyFailed" | "downloadFailed"
  >("idle")

  useEffect(() => {
    if (exportStatus !== "copied") return
    const timer = window.setTimeout(() => setExportStatus("idle"), 1600)
    return () => window.clearTimeout(timer)
  }, [exportStatus])

  async function usePng(action: "copy" | "download") {
    if (!preview) return

    setExportStatus("busy")
    try {
      if (action === "copy") {
        // Start the clipboard write during the click, before encoding finishes.
        const png = exportPng(preview.src)
        // Keep encoding rejection handled if the clipboard API throws first.
        void png.catch(() => {})
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": png }),
        ])
      } else {
        downloadBlob(await exportPng(preview.src), "chemical-equation.png")
      }
      setExportStatus(action === "copy" ? "copied" : "idle")
    } catch {
      setExportStatus(action === "copy" ? "copyFailed" : "downloadFailed")
    }
  }

  return (
    <div>
      <div className="flex min-h-9 flex-wrap gap-2">
        <Button
          type="button"
          className="min-h-9"
          disabled={!preview || exportStatus === "busy"}
          onClick={() => void usePng("copy")}
        >
          {exportStatus === "copied" ? (
            <Check data-icon="inline-start" aria-hidden="true" />
          ) : (
            <ImageIcon data-icon="inline-start" aria-hidden="true" />
          )}
          {messages.copyImage}
        </Button>
        <ToolCopyButton
          value={preview?.latex ?? ""}
          copyLabel={messages.copy}
          copiedLabel={messages.copied}
          failedLabel={messages.copyFailed}
          className="min-h-9"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="min-h-9"
              disabled={!preview}
            >
              <Download data-icon="inline-start" aria-hidden="true" />
              {messages.download}
              <ChevronDown data-icon="inline-end" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-max max-w-[calc(100vw-1.5rem)]"
          >
            <DropdownMenuItem
              disabled={exportStatus === "busy"}
              onSelect={() => void usePng("download")}
            >
              <bdi>PNG</bdi>
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                if (!preview) return
                downloadBlob(
                  new Blob([preview.svg], { type: "image/svg+xml" }),
                  "chemical-equation.svg"
                )
              }}
            >
              <bdi>SVG</bdi>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <span role="status" className="sr-only">
        {exportStatus === "copied" ? messages.copied : ""}
      </span>
      <p role="status" className="text-sm text-destructive empty:hidden">
        {exportStatus === "copyFailed"
          ? messages.copyFailed
          : exportStatus === "downloadFailed"
            ? messages.exportError
            : ""}
      </p>
    </div>
  )
}
