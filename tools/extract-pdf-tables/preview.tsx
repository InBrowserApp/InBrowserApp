import { useCallback, useState } from "react"
import { Card, CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { Button } from "@workspace/ui/components/ui/button"
import { ImageCrop } from "@workspace/ui/components/ui/image-crop"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronLeft, ChevronRight, LoaderCircle } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import type { Area, Messages } from "./types"
import type { TablePage } from "./pdf"

const wholePage: Area = { x: 0, y: 0, width: 100, height: 100 }

// Keep the handles operable while a drag inside the whole page starts a new box.
const wholePageCrop = String.raw`[&_.ReactCrop\_\_crop-selection]:pointer-events-none pointer-fine:[&_.ReactCrop\_\_drag-bar]:pointer-events-auto pointer-fine:[&_.ReactCrop\_\_drag-handle]:pointer-events-auto`

export function Preview({
  page,
  total,
  current,
  selection,
  columns,
  messages,
  onPage,
  onSelect,
}: {
  page: number
  total: number
  current: TablePage | null | undefined
  selection: Area | undefined
  columns: number[]
  messages: Messages
  onPage: (page: number) => void
  onSelect: (area: Area) => void
}) {
  const [draft, setDraft] = useState<Area>()
  const area = draft ?? selection
  const mount = useCallback(
    (element: HTMLDivElement | null) => {
      if (element && current) element.replaceChildren(current.canvas)
    },
    [current]
  )
  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
        <CardTitle>{messages.pagePreview}</CardTitle>
        <PageNavigation
          page={page}
          total={total}
          messages={messages}
          onPage={onPage}
        />
      </CardHeader>
      {current && current.boxes.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 border-t px-4 py-2">
          <p className="flex-1 basis-36 text-sm text-muted-foreground">
            {messages.selectionHint}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="max-sm:min-h-10"
            onClick={() => {
              setDraft(undefined)
              onSelect(wholePage)
            }}
          >
            {messages.wholePage}
          </Button>
        </div>
      )}
      <div className="grid min-h-52 grid-cols-1 place-items-center border-t bg-muted/50 p-3 sm:p-4">
        {current ? (
          <div
            dir="ltr"
            className="relative max-w-full bg-white shadow-sm"
            style={{
              width: Math.min(
                620,
                (690 * current.canvas.width) / current.canvas.height
              ),
            }}
          >
            <ImageCrop
              className={cn(
                "block w-full",
                current.boxes.length > 0 && "touch-none",
                area?.width === 100 && area.height === 100 && wholePageCrop
              )}
              crop={area && { unit: "%", ...area }}
              disabled={!current.boxes.length}
              ariaLabels={{
                cropArea: messages.moveSelection,
                nwDragHandle: messages.resizeSelection,
                nDragHandle: messages.resizeSelection,
                neDragHandle: messages.resizeSelection,
                eDragHandle: messages.resizeSelection,
                seDragHandle: messages.resizeSelection,
                sDragHandle: messages.resizeSelection,
                swDragHandle: messages.resizeSelection,
                wDragHandle: messages.resizeSelection,
              }}
              onChange={(_, crop) => setDraft(crop)}
              onDragEnd={() => setDraft(undefined)}
              onComplete={(_, crop) => {
                if (crop.width <= 0 || crop.height <= 0) return
                setDraft(undefined)
                onSelect(crop)
              }}
            >
              <div
                ref={mount}
                role="img"
                aria-label={messages.pageLabel.replace("{page}", String(page))}
                className="[&>canvas]:block [&>canvas]:h-auto [&>canvas]:w-full"
              />
            </ImageCrop>
            {selection &&
              !draft &&
              columns.map((x) => (
                <span
                  key={x}
                  aria-hidden="true"
                  className="pointer-events-none absolute border-s border-dashed border-blue-600"
                  style={{
                    left: `${x}%`,
                    top: `${selection.y}%`,
                    height: `${selection.height}%`,
                  }}
                />
              ))}
          </div>
        ) : (
          <p
            role="status"
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            {current === null ? (
              messages.pageError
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

function PageNavigation({
  page,
  total,
  messages,
  onPage,
}: {
  page: number
  total: number
  messages: Messages
  onPage: (page: number) => void
}) {
  const [draft, setDraft] = useState<string | null>(null)
  function confirm(input: HTMLInputElement) {
    const value = input.valueAsNumber
    setDraft(null)
    if (Number.isInteger(value)) onPage(Math.min(total, Math.max(1, value)))
  }
  return (
    <div className="flex items-center gap-1">
      <Button
        type="button"
        size="icon-sm"
        variant="ghost"
        className="max-sm:size-10"
        aria-label={messages.previousPage}
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
      >
        <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
      </Button>
      <Input
        type="number"
        inputMode="numeric"
        dir="ltr"
        min={1}
        max={total}
        aria-label={messages.page}
        value={draft ?? page}
        className="h-8 w-14 [appearance:textfield] px-1 text-center tabular-nums [&::-webkit-inner-spin-button]:appearance-none"
        onChange={(event) => setDraft(event.currentTarget.value)}
        onBlur={(event) => confirm(event.currentTarget)}
        onKeyDown={(event) => {
          if (event.key === "Enter") confirm(event.currentTarget)
        }}
      />
      <span className="text-sm text-muted-foreground">
        {messages.pageCount.replace("{total}", String(total))}
      </span>
      <Button
        type="button"
        size="icon-sm"
        variant="ghost"
        className="max-sm:size-10"
        aria-label={messages.nextPage}
        disabled={page === total}
        onClick={() => onPage(page + 1)}
      >
        <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
      </Button>
    </div>
  )
}
