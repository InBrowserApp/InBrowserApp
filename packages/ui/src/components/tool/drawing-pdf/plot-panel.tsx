import { useEffect, useId, useRef, useState } from "react"
import { millimeters, plotLayout, plotPdf } from "@workspace/dxf-drawing/plot"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { PaperSize, PlotDrawing } from "@workspace/dxf-drawing/plot"

export type PlotMessages = {
  preview: string
  paperSize: string
  letter: string
  dimensions: string
  fitPaper: string
  download: string
  working: string
  saveFailed: string
}

export function PlotPanel({
  drawing,
  filename,
  messages: m,
  lang,
  size,
  onSize,
}: {
  drawing: PlotDrawing
  filename: string
  messages: PlotMessages
  lang: string
  size: PaperSize
  onSize: (size: PaperSize) => void
}) {
  const sheet = plotLayout(drawing, size)
  const ratio = sheet.width / sheet.height
  const paperId = useId()
  const picker = useRef<HTMLSelectElement>(null)
  const active = useRef<AbortController>(null)
  const [preview, setPreview] = useState<string>()
  const [status, setStatus] = useState<"working" | "failed">()

  useEffect(() => {
    const url = URL.createObjectURL(drawing.svg)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [drawing])

  useEffect(() => {
    if (document.activeElement === document.body) {
      picker.current?.focus({ preventScroll: true })
    }
    return () => active.current?.abort()
  }, [])

  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 })
  const dimensions = m.dimensions
    .replace("{width}", number.format(millimeters(sheet.width)))
    .replace("{height}", number.format(millimeters(sheet.height)))

  async function save() {
    const controller = new AbortController()
    active.current = controller
    setStatus("working")
    try {
      const pdf = await plotPdf(drawing, size)
      if (controller.signal.aborted) return
      downloadBlob(
        pdf,
        `${filename.replace(/\.(?:dwg|dxf)$/i, "") || "drawing"}.pdf`
      )
      setStatus(undefined)
    } catch {
      if (!controller.signal.aborted) setStatus("failed")
    }
  }

  return (
    <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1fr)_minmax(15rem,20rem)]">
      <div className="grid min-w-0 place-items-center rounded-lg border bg-muted/40 p-4">
        <div
          className="relative w-full overflow-hidden border bg-white shadow-sm"
          style={{ aspectRatio: ratio, maxWidth: Math.min(465, 340 * ratio) }}
        >
          {preview && (
            <img
              src={preview}
              alt={m.preview}
              className="absolute object-contain"
              style={{
                left: `${(sheet.x / sheet.width) * 100}%`,
                top: `${(sheet.y / sheet.height) * 100}%`,
                width: `${(sheet.artworkWidth / sheet.width) * 100}%`,
                height: `${(sheet.artworkHeight / sheet.height) * 100}%`,
              }}
            />
          )}
        </div>
      </div>
      <ToolPanelCard>
        <ToolPanelCardContent className="gap-4">
          <div className="grid gap-2">
            <label htmlFor={paperId} className="text-sm font-medium">
              {m.paperSize}
            </label>
            <select
              ref={picker}
              id={paperId}
              className="h-11 min-w-0 rounded-lg border border-input bg-background px-3 text-sm focus-visible:ring-2 focus-visible:ring-ring"
              value={size}
              disabled={status === "working"}
              onChange={(event) => {
                setStatus(undefined)
                onSize(event.currentTarget.value as PaperSize)
              }}
            >
              <option value="a4">A4</option>
              <option value="a3">A3</option>
              <option value="letter">{m.letter}</option>
            </select>
            <p className="text-sm text-muted-foreground">
              <bdi dir="ltr">{dimensions}</bdi>
              <span className="block">{m.fitPaper}</span>
            </p>
          </div>
          <Button
            type="button"
            className="h-auto min-h-11 py-2 whitespace-normal"
            disabled={status === "working"}
            onClick={() => void save()}
          >
            {status === "working" ? (
              <Spinner data-icon="inline-start" aria-hidden="true" />
            ) : (
              <Download data-icon="inline-start" aria-hidden="true" />
            )}
            {status === "working" ? m.working : m.download}
          </Button>
          <p role="status" className="sr-only">
            {status === "working" && m.working}
          </p>
          {status === "failed" && (
            <Alert variant="destructive">
              <AlertDescription>{m.saveFailed}</AlertDescription>
            </Alert>
          )}
        </ToolPanelCardContent>
      </ToolPanelCard>
    </div>
  )
}
