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
  return outcomes.flatMap((entry) => {
    if (!("result" in entry)) return []
    const { outputName, blob } = entry.result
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
  const canArchive = !busy && outcomes.some((entry) => "result" in entry)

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
            const outcome = outcomes[index]
            const result =
              outcome && "result" in outcome ? outcome.result : null
            const error = outcome && "error" in outcome ? outcome.error : ""
            const Icon = error ? TriangleAlert : ImageIcon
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
                    <dl className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <div>
                        <dt className="inline">{m.originalSizeLabel} </dt>
                        <dd className="inline font-medium">
                          <bdi>{formatBytes(file.size)}</bdi>
                        </dd>
                      </div>
                      {result && (
                        <>
                          <div>
                            <dt className="inline">{m.optimizedSizeLabel} </dt>
                            <dd className="inline font-medium">
                              <bdi>{formatBytes(result.optimizedBytes)}</bdi>
                            </dd>
                          </div>
                          <div>
                            {result.blob === file ? (
                              <dt>{m.keptOriginal}</dt>
                            ) : (
                              <>
                                <dt className="inline">{m.savedLabel} </dt>
                                <dd className="inline font-medium">
                                  <bdi>
                                    {formatPercent(result.savedPercent)}
                                  </bdi>
                                </dd>
                              </>
                            )}
                          </div>
                        </>
                      )}
                    </dl>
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
