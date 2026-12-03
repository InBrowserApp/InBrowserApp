import { useEffect, useRef, useState } from "react"
import { createZip } from "@workspace/archive/write-zip"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Download, ImageIcon, TriangleAlert } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { formatBytes, formatPercent } from "./utils"
import type { Outcome, PngOptimizerMessages } from "./types"

function zipItems(outcomes: Outcome[]) {
  const used = new Set<string>()
  return outcomes.flatMap(({ result }) => {
    if (!result) return []
    const { outputName, blob } = result
    const stem = outputName.slice(0, -4).normalize("NFC")
    let path = `${stem}.png`
    for (let copy = 2; used.has(path.toLowerCase()); copy++) {
      path = `${stem} (${copy}).png`
    }
    used.add(path.toLowerCase())
    return [{ path, file: new File([blob], path, { type: "image/png" }) }]
  })
}

export function BatchResults({
  files,
  outcomes,
  busy,
  m,
}: {
  files: File[]
  outcomes: Outcome[]
  busy: boolean
  m: PngOptimizerMessages
}) {
  const activeZip = useRef<AbortController | null>(null)
  const [zipStatus, setZipStatus] = useState<"idle" | "packing" | "failed">(
    "idle"
  )
  useEffect(() => {
    setZipStatus("idle")
    return () => {
      activeZip.current?.abort()
      activeZip.current = null
    }
  }, [outcomes])

  async function archive() {
    if (activeZip.current) return
    const controller = new AbortController()
    const { signal } = controller
    activeZip.current = controller
    setZipStatus("packing")
    try {
      const blob = await createZip(zipItems(outcomes), 0, signal, () => {})
      signal.throwIfAborted()
      downloadBlob(blob, "optimized-pngs.zip")
      setZipStatus("idle")
    } catch {
      if (!signal.aborted) setZipStatus("failed")
    } finally {
      if (activeZip.current === controller) activeZip.current = null
    }
  }

  const progress = m.batchProgress
    .replace("{done}", String(outcomes.length))
    .replace("{total}", String(files.length))
  const canArchive = !busy && outcomes.some(({ result }) => result)

  return (
    <ToolPanelCard>
      <CardHeader className="flex flex-wrap items-center justify-between gap-3 border-b">
        <div>
          <CardTitle>{m.batchResults}</CardTitle>
          <CardDescription role="status">
            {busy || outcomes.length ? progress : m.resultDescription}
          </CardDescription>
        </div>
        <Button
          type="button"
          disabled={!canArchive || zipStatus === "packing"}
          onClick={() => void archive()}
        >
          <Download aria-hidden="true" data-icon="inline-start" />
          {zipStatus === "packing" ? m.batchPacking : m.batchDownload}
        </Button>
      </CardHeader>
      <ToolPanelCardContent className="gap-3">
        {zipStatus === "failed" && (
          <p role="alert" className="text-sm text-destructive">
            {m.batchZipFailed}
          </p>
        )}
        <ul className="divide-y rounded-lg border" aria-label={m.batchResults}>
          {files.map((file, index) => {
            const { result, error } = outcomes[index] ?? {}
            const Icon = error ? TriangleAlert : ImageIcon
            const keptOriginal = result?.blob === file
            const metrics = [
              { label: m.originalSizeLabel, value: formatBytes(file.size) },
            ]
            if (result) {
              metrics.push({
                label: m.optimizedSizeLabel,
                value: formatBytes(result.optimizedBytes),
              })
              if (!keptOriginal) {
                metrics.push({
                  label: m.savedLabel,
                  value: formatPercent(result.savedPercent),
                })
              }
            }
            return (
              <li
                key={index}
                className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5"
              >
                <Icon
                  aria-hidden="true"
                  className={
                    error
                      ? "size-4 shrink-0 text-destructive"
                      : "size-4 shrink-0 text-muted-foreground"
                  }
                />
                <div className="min-w-0 flex-1 basis-36">
                  <p className="text-sm font-medium wrap-anywhere">
                    <bdi>{file.name}</bdi>
                  </p>
                  {error ? (
                    <p className="text-sm wrap-anywhere text-destructive">
                      {error}
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <dl className="flex flex-wrap gap-x-4 gap-y-1">
                        {metrics.map(({ label, value }) => (
                          <div key={label}>
                            <dt className="inline">{label} </dt>
                            <dd className="inline font-medium">
                              <bdi>{value}</bdi>
                            </dd>
                          </div>
                        ))}
                      </dl>
                      {keptOriginal && <p>{m.keptOriginal}</p>}
                    </div>
                  )}
                </div>
                {result && (
                  <DocumentDownload
                    file={result.blob}
                    filename={result.outputName}
                    label={m.downloadOptimizedLabel}
                    accessibleLabel={`${m.downloadOptimizedLabel} ${file.name}`}
                    variant="outline"
                  />
                )}
              </li>
            )
          })}
        </ul>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
