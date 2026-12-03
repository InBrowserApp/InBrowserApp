import { useEffect, useRef, useState } from "react"

import { Card } from "@workspace/ui/components/ui/card"
import { PdfPreviewToolbar } from "@workspace/ui/components/tool/pdf-preview-toolbar"
import type { Reader, ReaderState } from "@workspace/pdf-reader"

import type { Messages } from "./client"

const initial: ReaderState = {
  page: 1,
  total: 0,
  zoom: 100,
  current: 0,
  matches: 0,
  searching: false,
  query: "",
}

export function PdfPreview({
  file,
  messages,
}: {
  file: Blob
  messages: Messages["preview"]
}) {
  const container = useRef<HTMLDivElement>(null)
  const [reader, setReader] = useState<Reader | null>(null)
  const [state, setState] = useState(initial)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const element = container.current!
    const controller = new AbortController()
    const { signal } = controller
    const fail = () => {
      if (signal.aborted) return
      setFailed(true)
      controller.abort()
    }

    void import("@workspace/pdf-reader")
      .then(({ openReader }) =>
        openReader({
          file,
          container: element,
          signal,
          onChange: (update) => setState((value) => ({ ...value, ...update })),
          onPassword: fail,
          onError: fail,
        })
      )
      .then((opened) => {
        if (signal.aborted) return
        opened.zoom("page-fit")
        setReader(opened)
      })
      .catch(fail)
    return () => controller.abort()
  }, [file])

  return (
    <Card className="min-w-0 gap-0 py-0">
      <h2 className="border-b px-4 py-3 font-semibold">{messages.title}</h2>
      {reader && !failed && (
        <PdfPreviewToolbar reader={reader} state={state} m={messages} />
      )}
      {(failed || !reader) && (
        <p role="status" className="p-4 text-sm text-muted-foreground">
          {failed ? messages.failed : messages.loading}
        </p>
      )}
      {!failed && (
        <div className="relative h-[clamp(23rem,60vh,42rem)] bg-muted">
          <div
            ref={container}
            className="pdf-reader-container absolute inset-0 overflow-auto"
            dir="ltr"
            role="region"
            // The PDF preview scrolls independently of the page.
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            aria-label={messages.title}
            aria-busy={!reader}
          >
            <div className="pdfViewer" />
          </div>
        </div>
      )}
    </Card>
  )
}
