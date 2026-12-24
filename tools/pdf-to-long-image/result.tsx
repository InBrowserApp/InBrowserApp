import { useState, useRef, useEffect } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import { Button } from "@workspace/ui/components/ui/button"
import { DocumentDownload } from "@workspace/ui/components/tool/document-download"
import { convert, type Format, type ImageResult } from "./convert"
import type { Messages } from "./client"

export function Result({
  pdf,
  name,
  numbers,
  width,
  format,
  lang,
  m,
}: {
  pdf: PDFDocumentProxy
  name: string
  numbers: number[]
  width: number
  format: Format
  lang: string
  m: Messages
}) {
  const [job, setJob] = useState<
    number | ImageResult | "limit" | "failed" | "cancelled"
  >(1)
  const request = useRef<AbortController>(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    request.current = controller
    const timer = setTimeout(async () => {
      try {
        const result = await convert(
          pdf,
          numbers,
          width,
          format,
          signal,
          setJob
        )
        if (!signal.aborted) setJob(result ?? "limit")
      } catch {
        if (!signal.aborted) setJob("failed")
      }
    }, 250)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [pdf, numbers, width, format, attempt])
  const url = useObjectUrl(typeof job === "object" ? job.file : null)
  return (
    <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 [&_a]:h-auto [&_a]:min-h-11 [&_a]:whitespace-normal [&_button]:h-auto [&_button]:min-h-11 [&_button]:whitespace-normal">
      <h2 className="font-medium">{m.preview}</h2>
      {typeof job === "number" ? (
        <>
          <p role="status">
            {m.progress
              .replace("{page}", job.toLocaleString(lang))
              .replace("{total}", numbers.length.toLocaleString(lang))}
          </p>
          <Button
            variant="outline"
            onClick={() => {
              request.current?.abort()
              setJob("cancelled")
            }}
          >
            {m.cancel}
          </Button>
        </>
      ) : typeof job === "string" ? (
        <>
          {job !== "cancelled" && (
            <p role="alert" className="text-sm text-destructive">
              {m[job]}
            </p>
          )}
          {job !== "limit" && (
            <Button
              onClick={() => {
                setJob(1)
                setAttempt((n) => n + 1)
              }}
            >
              {m.retry}
            </Button>
          )}
        </>
      ) : (
        <>
          <p role="status" className="text-sm text-muted-foreground">
            <bdi dir="ltr">
              {job.width} × {job.height} px
            </bdi>
          </p>
          {job.width < width && <p className="text-sm">{m.reduced}</p>}
          <DocumentDownload
            file={job.file}
            filename={
              name.replace(/\.pdf$/i, "") + "-long." + format.toLowerCase()
            }
            label={m.download.replace("{format}", format)}
          />
          {url && (
            <div
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Let keyboard users scroll the full image.
              tabIndex={0}
              role="region"
              aria-label={m.preview}
              className="max-h-96 overflow-auto rounded-md border"
            >
              <img
                src={url}
                alt={m.preview}
                width={job.width}
                height={job.height}
                className="mx-auto h-auto max-w-full"
              />
            </div>
          )}
        </>
      )}
    </section>
  )
}
