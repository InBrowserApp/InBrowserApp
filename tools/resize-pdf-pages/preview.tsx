import { useCallback } from "react"
import { DocumentNumberInput } from "@workspace/ui/components/tool/document-number-input"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import { fit, pointsPerUnit, type Size, type Unit } from "./core/layout"
import type { Preview } from "./pdf"
import type { Messages } from "./types"

export function ResizePreview({
  preview,
  target,
  unit,
  page,
  total,
  setPage,
  format,
  messages,
}: {
  preview: Preview | null | undefined
  target: Size | undefined
  unit: Unit
  page: number
  total: number
  setPage: (page: number) => void
  format: (value: number) => string
  messages: Messages
}) {
  const canvas = preview?.canvas
  const mount = useCallback(
    (node: HTMLDivElement | null) => {
      if (node && canvas) node.replaceChildren(canvas)
    },
    [canvas]
  )
  const pageLabel = messages.page
    .replace("{page}", format(page))
    .replace("{total}", format(total))
  const size = ({ width, height }: Size) =>
    messages.size
      .replace("{width}", format(width / pointsPerUnit[unit]))
      .replace("{height}", format(height / pointsPerUnit[unit]))
      .replace("{unit}", unit)

  const frame = target ?? preview?.view
  const placement = preview && frame ? fit(preview.view, frame) : undefined

  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2">
        <CardTitle>{messages.preview}</CardTitle>
        <div className="flex min-w-0 items-center gap-1 text-sm">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-10 shrink-0"
            disabled={page === 1}
            aria-label={messages.previous}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
          </Button>
          <DocumentNumberInput
            aria-label={messages.pageNumber}
            dir="ltr"
            min={1}
            max={total}
            value={page}
            onCommit={setPage}
            className="h-10 w-16 [appearance:textfield] px-1 text-center tabular-nums [&::-webkit-inner-spin-button]:appearance-none"
          />
          <span className="whitespace-nowrap text-muted-foreground tabular-nums">
            {messages.pageCount.replace("{total}", format(total))}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-10 shrink-0"
            disabled={page === total}
            aria-label={messages.next}
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
          </Button>
        </div>
      </CardHeader>
      <div className="grid min-h-44 min-w-0 place-items-center bg-muted/60 p-3 sm:p-4">
        {preview && frame && placement ? (
          <div
            role="img"
            aria-label={pageLabel}
            className="relative w-full overflow-hidden bg-white shadow-sm"
            style={{
              maxWidth: Math.min(620, (600 * frame.width) / frame.height),
              aspectRatio: `${frame.width} / ${frame.height}`,
            }}
          >
            <div
              ref={mount}
              className="absolute outline outline-slate-200 [&>canvas]:block [&>canvas]:size-full"
              style={{
                left: `${(placement.x / frame.width) * 100}%`,
                top: `${(placement.y / frame.height) * 100}%`,
                width: `${(placement.width / frame.width) * 100}%`,
                height: `${(placement.height / frame.height) * 100}%`,
              }}
            />
          </div>
        ) : (
          <p
            role="status"
            className="text-center text-sm text-muted-foreground"
          >
            {preview === null ? messages.previewError : messages.previewLoading}
          </p>
        )}
      </div>
      {preview && (
        <dl className="grid grid-cols-2 gap-3 border-t px-4 py-3 text-sm">
          <div>
            <dt className="text-muted-foreground">{messages.originalSize}</dt>
            <dd dir="ltr" className="w-fit tabular-nums">
              {size(preview.view)}
            </dd>
          </div>
          {target && (
            <div>
              <dt className="text-muted-foreground">{messages.newSize}</dt>
              <dd dir="ltr" className="w-fit font-medium tabular-nums">
                {size(target)}
              </dd>
            </div>
          )}
        </dl>
      )}
    </Card>
  )
}
