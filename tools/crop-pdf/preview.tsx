import { useCallback } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import { pointsPerMillimeter, type Rectangle } from "./core/geometry"
import type { Preview } from "./pdf"
import type { Messages } from "./types"

export function CropPreview({
  preview,
  crop,
  page,
  total,
  setPage,
  format,
  messages,
}: {
  preview: Preview | null | undefined
  crop: Rectangle | undefined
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
  const size = ({ width, height }: Pick<Rectangle, "width" | "height">) =>
    messages.size
      .replace("{width}", format(width / pointsPerMillimeter))
      .replace("{height}", format(height / pointsPerMillimeter))

  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2">
        <CardTitle>{messages.preview}</CardTitle>
        <div className="flex items-center gap-1 text-sm">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-10"
            disabled={page === 1}
            aria-label={messages.previous}
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
          </Button>
          <span aria-live="polite" className="tabular-nums">
            {pageLabel}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-10"
            disabled={page === total}
            aria-label={messages.next}
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
          </Button>
        </div>
      </CardHeader>
      <div className="grid min-h-44 min-w-0 place-items-center bg-muted/60 p-3 sm:p-4">
        {preview ? (
          <div
            role="img"
            aria-label={pageLabel}
            className="relative w-full overflow-hidden bg-white shadow-sm"
            style={{
              maxWidth: Math.min(
                620,
                (600 * preview.view.width) / preview.view.height
              ),
            }}
          >
            <div
              ref={mount}
              className="[&>canvas]:block [&>canvas]:h-auto [&>canvas]:w-full"
            />
            {crop && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute border border-sky-500 shadow-[0_0_0_100vmax_#17203399]"
                style={{
                  left: `${(crop.x / preview.view.width) * 100}%`,
                  top: `${(crop.y / preview.view.height) * 100}%`,
                  width: `${(crop.width / preview.view.width) * 100}%`,
                  height: `${(crop.height / preview.view.height) * 100}%`,
                }}
              />
            )}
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
          {crop && (
            <div>
              <dt className="text-muted-foreground">{messages.croppedSize}</dt>
              <dd dir="ltr" className="w-fit font-medium tabular-nums">
                {size(crop)}
              </dd>
            </div>
          )}
        </dl>
      )}
    </Card>
  )
}
