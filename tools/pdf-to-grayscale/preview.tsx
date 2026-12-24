import { useCallback, useEffect, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"

import { renderEditablePage } from "@workspace/pdf-reader/editing"
import { Button } from "@workspace/ui/components/ui/button"
import { ChevronLeft, ChevronRight, LoaderCircle } from "@workspace/ui/icons"
import type { Messages } from "./types"

type Frame = {
  pdf: PDFDocumentProxy
  page: number
  canvas: HTMLCanvasElement | null
}

export function PreviewPage({
  pdf,
  page,
  label,
  m,
}: {
  pdf?: PDFDocumentProxy
  page: number
  label: string
  m: Pick<Messages, "previewError">
}) {
  const [frame, setFrame] = useState<Frame>()
  const current =
    frame?.pdf === pdf && frame?.page === page ? frame.canvas : undefined
  const mount = useCallback(
    (node: HTMLDivElement | null) => {
      if (node && current) node.replaceChildren(current)
    },
    [current]
  )

  useEffect(() => {
    if (!pdf) return
    const request = new AbortController()
    const { signal } = request
    void (async () => {
      try {
        const { canvas } = await renderEditablePage(
          await pdf.getPage(page),
          signal,
          {
            maxEdge: 900,
          }
        )
        if (!signal.aborted) setFrame({ pdf, page, canvas })
      } catch {
        if (!signal.aborted) setFrame({ pdf, page, canvas: null })
      }
    })()
    return () => request.abort()
  }, [pdf, page])

  return (
    <figure className="grid min-w-0 content-start gap-2">
      <figcaption className="text-center text-sm font-medium">
        {label}
      </figcaption>
      <div className="grid min-h-28 min-w-0 place-items-center p-2 sm:p-3">
        {current ? (
          <div
            ref={mount}
            role="img"
            aria-label={label}
            className="max-w-full bg-white shadow-sm [&>canvas]:block [&>canvas]:h-auto [&>canvas]:max-h-[420px] [&>canvas]:max-w-full [&>canvas]:object-contain"
          />
        ) : current === null || !pdf ? (
          <p className="text-sm text-muted-foreground">{m.previewError}</p>
        ) : (
          <LoaderCircle
            className="size-5 animate-spin text-muted-foreground"
            aria-hidden="true"
          />
        )}
      </div>
    </figure>
  )
}

export function GrayscalePreview({
  source,
  output,
  outputLabel,
  page,
  setPage,
  lang,
  messages: m,
}: {
  source: PDFDocumentProxy
  output?: PDFDocumentProxy
  outputLabel?: string
  page: number
  setPage: (page: number) => void
  lang: string
  messages: Messages
}) {
  const number = new Intl.NumberFormat(lang)
  const total = source.numPages
  const pageLabel = m.page
    .replace("{page}", number.format(page))
    .replace("{total}", number.format(total))

  return (
    <section className="min-w-0 rounded-xl border" aria-label={m.preview}>
      <div className="flex items-center justify-center gap-2 border-b p-1">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="size-10 shrink-0"
          aria-label={m.previous}
          disabled={page <= 1}
          onClick={() => setPage(page - 1)}
        >
          <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
        </Button>
        <span className="text-center text-sm tabular-nums" aria-live="polite">
          {pageLabel}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="size-10 shrink-0"
          aria-label={m.next}
          disabled={page >= total}
          onClick={() => setPage(page + 1)}
        >
          <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
        </Button>
      </div>
      <div
        className={`grid items-start gap-4 bg-muted/35 p-3 sm:p-4 ${outputLabel ? "md:grid-cols-2" : ""}`}
      >
        <PreviewPage pdf={source} page={page} label={m.original} m={m} />
        {outputLabel && (
          <PreviewPage pdf={output} page={page} label={outputLabel} m={m} />
        )}
      </div>
    </section>
  )
}
