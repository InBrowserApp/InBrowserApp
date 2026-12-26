import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download } from "@workspace/ui/icons"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type en from "./messages/en.json"

export type Messages = typeof en

type Job = { file: File; result?: Blob; failed?: boolean }

export default function GzipFileCompressor({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [supported, setSupported] = useState<boolean>()
  const [job, setJob] = useState<Job>()
  const [multiple, setMultiple] = useState(false)
  const active = useRef<AbortController | null>(null)
  useEffect(() => {
    setSupported(typeof CompressionStream !== "undefined")
    return () => active.current?.abort()
  }, [])

  function clear() {
    active.current?.abort()
    setJob(undefined)
    setMultiple(false)
  }

  async function compress(files: File[]) {
    if (files.length !== 1) {
      setMultiple(true)
      return
    }
    clear()
    const file = files[0]!
    const controller = new AbortController()
    active.current = controller
    const { signal } = controller
    setJob({ file })
    try {
      const stream = file
        .stream()
        .pipeThrough(new CompressionStream("gzip"), { signal })
      const result = await new Response(stream, {
        headers: { "Content-Type": "application/gzip" },
      }).blob()
      if (!signal.aborted) setJob({ file, result })
    } catch {
      if (!signal.aborted) setJob({ file, failed: true })
    }
  }

  if (supported === false) return <p role="alert">{m.unsupported}</p>
  const result = job?.result
  const filename = job
    ? fitDownloadName(job.file.name, ".gz".length) + ".gz"
    : ""
  const busy = job && !result && !job.failed

  return (
    <div className="grid gap-4">
      <fieldset disabled={!supported} className="min-w-0">
        <FileDropPicker
          compactName
          name={job?.file.name ?? ""}
          accept=""
          formats={m.formats}
          labels={m}
          onFiles={compress}
        />
      </fieldset>
      {multiple && (
        <p className="text-sm text-destructive" role="alert">
          {m.multiple}
        </p>
      )}
      {job && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-4">
            <div role="status" className="grid gap-3">
              {busy && <p>{m.compressing}</p>}
              {job.failed && <p className="text-destructive">{m.failed}</p>}
              {result && (
                <>
                  <bdi className="font-medium wrap-anywhere">{filename}</bdi>
                  <dl className="grid gap-3 sm:grid-cols-3">
                    {sizeRows(job.file.size, result.size, lang, m).map(
                      ([label, value]) => (
                        <div key={label}>
                          <dt className="text-sm text-muted-foreground">
                            {label}
                          </dt>
                          <dd className="font-medium tabular-nums">{value}</dd>
                        </div>
                      )
                    )}
                  </dl>
                </>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {result && (
                <Button
                  className="min-h-11 sm:min-h-0"
                  onClick={() => downloadBlob(result, filename)}
                >
                  <Download aria-hidden="true" />
                  {m.download}
                </Button>
              )}
              <Button
                className="min-h-11 sm:min-h-0"
                variant="outline"
                onClick={clear}
              >
                {busy ? m.cancel : m.reset}
              </Button>
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}

function sizeRows(
  original: number,
  compressed: number,
  lang: string,
  m: Messages
) {
  const bytes = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "byte",
    unitDisplay: "long",
  })
  const diff = compressed - original
  const change = original
    ? (Math.abs(diff) / original).toLocaleString(lang, {
        style: "percent",
        maximumSignificantDigits: 3,
      })
    : bytes.format(diff)
  return [
    [m.original, bytes.format(original)],
    [m.compressed, bytes.format(compressed)],
    [diff === 0 ? m.same : diff < 0 ? m.smaller : m.larger, change],
  ] as const
}
