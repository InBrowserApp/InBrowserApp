import { useCallback, useEffect, useRef, useState } from "react"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronLeft, ChevronRight, LoaderCircle } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { moveBox } from "./core/layout"
import { renderPage } from "./pdf-preview"
import type { Box, Messages, Placement } from "./types"

type RenderedPage = Awaited<ReturnType<typeof renderPage>>
const moves: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

export function usePagePreview(pdf: PDFDocumentProxy, page: number) {
  const [result, setResult] = useState<{
    page: number
    rendered: RenderedPage | null
  }>()

  useEffect(() => {
    const request = new AbortController()
    void renderPage(pdf, page, request.signal)
      .catch(() => null)
      .then((rendered) => {
        if (!request.signal.aborted) setResult({ page, rendered })
      })
    return () => request.abort()
  }, [pdf, page])

  return result?.page === page ? result.rendered : undefined
}

export function Preview({
  page,
  pageCount,
  rendered,
  marks,
  selected,
  messages,
  onPage,
  onSelect,
  onChange,
}: {
  page: number
  pageCount: number
  rendered: RenderedPage | null | undefined
  marks: Placement[]
  selected: Placement | undefined
  messages: Messages
  onPage: (page: number) => void
  onSelect: (id: number) => void
  onChange: (id: number, box: Box) => void
}) {
  const mount = useCallback(
    (node: HTMLDivElement | null) => {
      if (node && rendered) node.replaceChildren(rendered.canvas)
    },
    [rendered]
  )
  const [pageDraft, setPageDraft] = useState<string | null>(null)

  function commitPage(input: HTMLInputElement) {
    const value = input.valueAsNumber
    setPageDraft(null)
    if (Number.isInteger(value)) onPage(Math.max(1, Math.min(pageCount, value)))
  }

  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <CardTitle>{messages.preview}</CardTitle>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="max-sm:size-10"
            aria-label={messages.previous}
            title={messages.previous}
            disabled={page === 1}
            onClick={() => onPage(page - 1)}
          >
            <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
          </Button>
          <Input
            id="sign-pdf-page-number"
            type="number"
            inputMode="numeric"
            dir="ltr"
            min={1}
            max={pageCount}
            aria-label={messages.page}
            className="h-8 w-14 [appearance:textfield] px-1 text-center tabular-nums [&::-webkit-inner-spin-button]:appearance-none"
            value={pageDraft ?? page}
            onFocus={(event) => event.currentTarget.select()}
            onChange={(event) => setPageDraft(event.currentTarget.value)}
            onBlur={(event) => commitPage(event.currentTarget)}
            onKeyDown={(event) => {
              if (event.key === "Enter") commitPage(event.currentTarget)
            }}
          />
          <span className="text-sm text-muted-foreground">
            {messages.pageCount.replace("{total}", String(pageCount))}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="max-sm:size-10"
            aria-label={messages.next}
            title={messages.next}
            disabled={page === pageCount}
            onClick={() => onPage(page + 1)}
          >
            <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
          </Button>
        </div>
      </CardHeader>
      <div className="grid min-h-56 grid-cols-1 place-items-center border-t bg-muted/55 p-3 sm:p-5">
        {rendered ? (
          <div
            dir="ltr"
            className="relative isolate max-w-full bg-white shadow-sm"
            style={{
              width: Math.min(
                760,
                (680 * rendered.view.width) / rendered.view.height
              ),
            }}
          >
            <div
              ref={mount}
              role="img"
              aria-label={messages.pageLabel.replace("{page}", String(page))}
              className="[&>canvas]:block [&>canvas]:h-auto [&>canvas]:w-full"
            />
            {marks.map((mark) => (
              <Mark
                key={mark.id}
                mark={mark}
                label={messages.placement.replace("{number}", String(mark.id))}
                active={selected?.id === mark.id}
                onSelect={() => onSelect(mark.id)}
                onChange={(box) => onChange(mark.id, box)}
              />
            ))}
          </div>
        ) : (
          <p
            role="status"
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            {rendered === null ? (
              messages.previewError
            ) : (
              <>
                <LoaderCircle
                  className="size-4 animate-spin"
                  aria-hidden="true"
                />
                {messages.loadingPage}
              </>
            )}
          </p>
        )}
      </div>
    </Card>
  )
}

function Mark({
  mark: { id, image, box },
  label,
  active,
  onSelect,
  onChange,
}: {
  mark: Placement
  label: string
  active: boolean
  onSelect: () => void
  onChange: (box: Box) => void
}) {
  const drag = useRef<{
    pointer: number
    x: number
    y: number
    box: Box
    width: number
    height: number
  } | null>(null)
  return (
    <button
      id={`pdf-signature-placement-${id}`}
      type="button"
      aria-label={label}
      aria-pressed={active}
      className={cn(
        "absolute cursor-grab touch-none rounded-xs outline-2 -outline-offset-1 outline-transparent after:absolute after:-inset-2 hover:outline-blue-500 focus-visible:outline-blue-600 active:cursor-grabbing",
        active && "outline-blue-500"
      )}
      style={{
        left: `${box.x * 100}%`,
        top: `${box.y * 100}%`,
        width: `${box.width * 100}%`,
        height: `${box.height * 100}%`,
      }}
      onFocus={onSelect}
      onClick={onSelect}
      onPointerDown={(event) => {
        if (event.button !== 0 || drag.current) return
        const element = event.currentTarget
        const bounds = element.parentElement!.getBoundingClientRect()
        drag.current = {
          pointer: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          box,
          width: bounds.width,
          height: bounds.height,
        }
        element.setPointerCapture(event.pointerId)
        onSelect()
      }}
      onPointerMove={(event) => {
        const start = drag.current
        if (start?.pointer !== event.pointerId) return
        onChange(
          moveBox(
            start.box,
            start.box.x + (event.clientX - start.x) / start.width,
            start.box.y + (event.clientY - start.y) / start.height
          )
        )
      }}
      onLostPointerCapture={() => {
        drag.current = null
      }}
      onKeyDown={(event) => {
        const direction = moves[event.key]
        if (!direction) return
        event.preventDefault()
        const step = event.shiftKey ? 0.025 : 0.005
        onChange(
          moveBox(box, box.x + direction[0] * step, box.y + direction[1] * step)
        )
      }}
    >
      <img
        src={image.url}
        alt=""
        draggable={false}
        className="block size-full"
      />
    </button>
  )
}
