import { useCallback, useEffect, useState } from "react"
import { renderEditablePage } from "@workspace/pdf-reader/editing"
import type { PDFDocumentProxy } from "pdfjs-dist"
import type { Order } from "./core/split"
import type { Messages } from "./client"

export function Preview({
  pdf,
  index,
  percent,
  order,
  whole,
  lang,
  messages: m,
}: {
  pdf: PDFDocumentProxy
  index: number
  percent: number
  order: Order
  whole: number[]
  lang: string
  messages: Messages
}) {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>()
  const mount = useCallback(
    (node: HTMLDivElement | null) => {
      if (node && canvas) node.replaceChildren(canvas)
    },
    [canvas]
  )
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    void pdf
      .getPage(index + 1)
      .then((page) => renderEditablePage(page, signal))
      .then(({ canvas }) => {
        if (!signal.aborted) setCanvas(canvas)
      })
      .catch(() => {
        if (!signal.aborted) setCanvas(null)
      })
    return () => controller.abort()
  }, [pdf, index])
  const start = index * 2 + 1 - whole.filter((i) => i < index).length
  const single = whole.includes(index)
  const horizontal = order === "top" || order === "bottom"
  const reverse = order === "right" || order === "bottom"
  const first = reverse && !single ? start + 1 : start
  const second = reverse ? start : start + 1
  const badge =
    "absolute grid min-h-7 min-w-7 place-items-center rounded-md bg-slate-950/90 px-1 text-sm font-medium text-white shadow ring-1 ring-white"
  return (
    <div className="grid min-h-48 min-w-0 place-items-center rounded-lg bg-muted p-3">
      {canvas ? (
        <div
          className="relative w-full overflow-hidden shadow-sm"
          dir="ltr"
          style={{ maxWidth: (480 * canvas.width) / canvas.height }}
        >
          <div
            ref={mount}
            className="[&_canvas]:block [&_canvas]:h-auto [&_canvas]:w-full"
          />
          {!single && (
            <div
              aria-hidden="true"
              className="absolute bg-sky-500 ring-1 ring-white/80"
              style={
                horizontal
                  ? {
                      top: percent + "%",
                      left: 0,
                      right: 0,
                      height: 2,
                      transform: "translateY(-50%)",
                    }
                  : {
                      left: percent + "%",
                      top: 0,
                      bottom: 0,
                      width: 2,
                      transform: "translateX(-50%)",
                    }
              }
            />
          )}
          <span className={badge + " top-1 left-1"}>
            {first.toLocaleString(lang)}
          </span>
          {!single && (
            <span
              className={
                badge + (horizontal ? " bottom-1 left-1" : " top-1 right-1")
              }
            >
              {second.toLocaleString(lang)}
            </span>
          )}
        </div>
      ) : (
        <p role="status" className="text-sm text-muted-foreground">
          {canvas === null ? m.noPreview : m.reading}
        </p>
      )}
    </div>
  )
}
