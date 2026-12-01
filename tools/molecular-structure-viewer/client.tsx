import { useEffect, useId, useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ChevronDown,
  Download,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exportPng } from "@workspace/ui/lib/svg-to-png"

import type { drawMolecule } from "./core/draw"
import type { Messages } from "./types"

const example = "CC(=O)Oc1ccccc1C(=O)O"
const zooms = [1, 1.25, 1.5, 2, 2.5, 3] as const
type Renderer =
  | { status: "loading" | "unavailable" }
  | { status: "ready"; draw: typeof drawMolecule }

export default function MolecularStructureViewer({
  lang,
  messages,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const [source, setSource] = useState(example)
  const [zoomIndex, setZoomIndex] = useState(0)
  const [failedSource, setFailedSource] = useState<string | null>(null)
  const [renderer, setRenderer] = useState<Renderer>({ status: "loading" })

  useEffect(() => {
    let mounted = true
    void import("./core/draw").then(
      ({ drawMolecule }) => {
        if (mounted) setRenderer({ status: "ready", draw: drawMolecule })
      },
      () => {
        if (mounted) setRenderer({ status: "unavailable" })
      }
    )
    return () => {
      mounted = false
    }
  }, [])

  const preview = useMemo(() => {
    if (!source.trim()) return { status: "empty" } as const
    if (renderer.status !== "ready") return { status: renderer.status }
    const result = renderer.draw(source)
    if (result.status !== "ready") return result
    return {
      ...result,
      src: `data:image/svg+xml,${encodeURIComponent(result.svg)}`,
    }
  }, [renderer, source])
  const zoom = zooms[zoomIndex]!
  const zoomLabel = new Intl.NumberFormat(lang, { style: "percent" }).format(
    zoom
  )
  const ready = preview.status === "ready"

  function changeSource(value: string) {
    setSource(value)
    setZoomIndex(0)
    setFailedSource(null)
  }

  async function downloadPng() {
    if (preview.status !== "ready") return
    setFailedSource(null)
    try {
      downloadBlob(await exportPng(preview.src), "molecular-structure.png")
    } catch {
      setFailedSource(source)
    }
  }

  return (
    <Card className="min-w-0">
      <CardContent className="grid min-w-0 gap-6 lg:grid-cols-2">
        <div className="grid min-w-0 content-start gap-2">
          <div className="flex min-h-9 flex-wrap items-center justify-between gap-2">
            <label htmlFor={id} className="text-base font-medium">
              {messages.input}
            </label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => changeSource(example)}
            >
              {messages.example}
            </Button>
          </div>
          <Textarea
            id={id}
            dir="ltr"
            rows={4}
            value={source}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            placeholder="CCO"
            onChange={(event) => changeSource(event.target.value)}
            className="min-h-28 resize-y font-mono"
            aria-invalid={preview.status === "invalid" || undefined}
            aria-describedby={
              preview.status === "invalid" ? `${id}-status` : undefined
            }
          />
        </div>

        <section className="grid min-w-0 content-start gap-2">
          <div className="flex min-h-9 flex-wrap items-center justify-between gap-2">
            <h2 id={`${id}-preview`} className="text-base font-medium">
              {messages.preview}
            </h2>
            <div className="flex flex-wrap items-center gap-1">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={messages.zoomOut}
                title={messages.zoomOut}
                disabled={!ready || zoomIndex === 0}
                onClick={() => setZoomIndex(zoomIndex - 1)}
              >
                <ZoomOut aria-hidden="true" />
              </Button>
              <span
                aria-live="polite"
                className="px-1 text-sm text-muted-foreground"
              >
                <bdi>{zoomLabel}</bdi>
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={messages.zoomIn}
                title={messages.zoomIn}
                disabled={!ready || zoomIndex === zooms.length - 1}
                onClick={() => setZoomIndex(zoomIndex + 1)}
              >
                <ZoomIn aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={messages.fit}
                title={messages.fit}
                disabled={!ready || zoomIndex === 0}
                onClick={() => setZoomIndex(0)}
              >
                <Maximize2 aria-hidden="true" />
              </Button>
            </div>
          </div>
          <div
            className={`aspect-[32/21] max-h-96 overflow-auto rounded-lg border ${ready ? "bg-white" : "bg-muted/35"}`}
            role="region"
            aria-labelledby={`${id}-preview`}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The zoomed preview needs keyboard scrolling.
            tabIndex={ready && zoomIndex > 0 ? 0 : undefined}
          >
            {preview.status === "ready" ? (
              <img
                src={preview.src}
                alt={source}
                className="block max-w-none object-contain"
                style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}
              />
            ) : (
              <p
                id={`${id}-status`}
                role="status"
                className="grid h-full place-items-center p-3 text-center text-sm text-muted-foreground"
              >
                {messages[preview.status]}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" className="min-h-9" disabled={!ready}>
                  <Download data-icon="inline-start" aria-hidden="true" />
                  {messages.download}
                  <ChevronDown data-icon="inline-end" aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onSelect={() => void downloadPng()}>
                  <bdi>PNG</bdi>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => {
                    if (preview.status !== "ready") return
                    downloadBlob(
                      new Blob([preview.svg], { type: "image/svg+xml" }),
                      "molecular-structure.svg"
                    )
                  }}
                >
                  <bdi>SVG</bdi>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            {ready && failedSource === source && (
              <p role="status" className="text-sm text-destructive">
                {messages.exportError}
              </p>
            )}
          </div>
        </section>
      </CardContent>
    </Card>
  )
}
