import { useEffect, useRef, useState } from "react"
import { createZip } from "@workspace/archive/write-zip"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { Button } from "@workspace/ui/components/ui/button"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { FileText, TriangleAlert } from "@workspace/ui/icons"
import {
  conversionError,
  conversionStatus,
  isDocument,
  pdfName,
} from "./conversion-copy"
import type { Messages } from "./types"

type Entry = { file: File; pages: number } | { error: string }

function uniqueName(source: File, used: Set<string>) {
  const baseName = pdfName(source.name.split(/[/\\]/).pop()!).slice(0, -4)
  let name = `${baseName}.pdf`
  for (let copy = 2; used.has(name.toLowerCase()); copy++) {
    name = `${baseName} (${copy}).pdf`
  }
  used.add(name.toLowerCase())
  return name
}

export function Batch({
  files,
  m,
  onClear,
}: {
  files: File[]
  m: Messages
  onClear: () => void
}) {
  const currentConversion = useRef<AbortController>(null)
  const [entries, setEntries] = useState<Entry[]>([])
  const [detail, setDetail] = useState("")
  const [phase, setPhase] = useState<"converting" | "packing" | "done">(
    "converting"
  )
  const [zip, setZip] = useState<Blob | null>(null)
  const [zipFailed, setZipFailed] = useState(false)

  useEffect(() => {
    const session = new AbortController()
    const conversion = new AbortController()
    currentConversion.current = conversion
    const results: Entry[] = []
    const output: { path: string; file: File }[] = []
    const usedNames = new Set<string>()
    const append = (entry: Entry) => {
      results.push(entry)
      setEntries([...results])
    }

    async function run() {
      let engine: Promise<typeof import("./core/convert") | null> | undefined
      for (const source of files) {
        if (conversion.signal.aborted) break
        if (!isDocument(source)) {
          append({ error: m.invalid })
          continue
        }
        setDetail(m.reading)
        const renderer = await (engine ??= import("./core/convert").catch(
          () => null
        ))
        if (conversion.signal.aborted) break
        if (!renderer) {
          append({ error: m.engineUnavailable })
          continue
        }
        try {
          const { pdf, pages } = await renderer.convert(
            source,
            conversion.signal,
            (p) => {
              if (!conversion.signal.aborted) setDetail(conversionStatus(p, m))
            }
          )
          if (conversion.signal.aborted) break
          const path = uniqueName(source, usedNames)
          const file = new File([pdf], path, { type: pdf.type })
          output.push({ path, file })
          append({ file, pages })
        } catch (reason) {
          if (conversion.signal.aborted) break
          append({ error: conversionError(reason, m) })
        }
      }

      if (session.signal.aborted) return
      if (output.length) {
        setPhase("packing")
        try {
          const archive = await createZip(output, 0, session.signal, () => {})
          if (!session.signal.aborted) setZip(archive)
        } catch {
          if (!session.signal.aborted) setZipFailed(true)
        }
      }
      if (!session.signal.aborted) setPhase("done")
    }

    void run()
    return () => {
      session.abort()
      conversion.abort()
    }
  }, [files, m])

  const working = phase === "converting"
  const progress = m.batchProgress
    .replace("{done}", String(entries.length))
    .replace("{total}", String(files.length))

  return (
    <div className="flex min-w-0 flex-col gap-3 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-medium">{m.batchTitle}</p>
          <p role="status" className="text-sm text-muted-foreground">
            {phase === "packing" ? m.batchPacking : progress}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {zip && (
            <DocumentDownload
              file={zip}
              filename="converted-pdfs.zip"
              label={m.batchDownload}
            />
          )}
          <Button
            variant="outline"
            onClick={
              working ? () => currentConversion.current?.abort() : onClear
            }
          >
            {working ? m.cancel : m.clear}
          </Button>
        </div>
      </div>
      {zipFailed && (
        <p role="alert" className="text-sm text-destructive">
          {m.batchZipFailed}
        </p>
      )}
      <ul className="divide-y rounded-lg border" aria-label={m.batchTitle}>
        {files.map((source, index) => {
          const entry = entries[index]
          const active = working && index === entries.length
          const status = entry
            ? "error" in entry
              ? entry.error
              : m.ready.replace("{pages}", String(entry.pages))
            : phase !== "converting"
              ? m.batchCanceled
              : active
                ? detail || m.reading
                : m.batchQueued
          return (
            <li
              key={index}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5"
            >
              {active ? (
                <Spinner className="size-4 shrink-0 text-muted-foreground" />
              ) : entry && "error" in entry ? (
                <TriangleAlert
                  aria-hidden="true"
                  className="size-4 shrink-0 text-destructive"
                />
              ) : (
                <FileText
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
              )}
              <div className="min-w-0 flex-1 basis-40">
                <p className="text-sm font-medium wrap-anywhere">
                  <bdi>{source.name}</bdi>
                </p>
                <p className="text-sm wrap-anywhere text-muted-foreground">
                  {status}
                </p>
              </div>
              {entry && "file" in entry && (
                <DocumentDownload
                  file={entry.file}
                  filename={entry.file.name}
                  label={m.download}
                  accessibleLabel={`${m.download} ${entry.file.name}`}
                  variant="outline"
                />
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
