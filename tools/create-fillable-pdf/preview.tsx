import { useCallback, useRef } from "react"
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react"
import { DocumentNumberInput } from "@workspace/ui/components/tool/document-number-input"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { ChevronLeft, ChevronRight, List } from "@workspace/ui/icons"
import { fitBox } from "./fields"
import type {
  Box,
  DraftField,
  FieldKind,
  Messages,
  PageView,
  Point,
  Selection,
  Widget,
} from "./types"

type Display = { canvas: HTMLCanvasElement; view: PageView }

export function FormPreview({
  preview,
  page,
  total,
  fields,
  selected,
  placing,
  disabled,
  format,
  onPage,
  onSelect,
  onPlace,
  onMove,
  onFields,
  messages: m,
}: {
  preview: Display | null | undefined
  page: number
  total: number
  fields: DraftField[]
  selected: Selection | null
  placing: FieldKind | undefined
  disabled: boolean
  format: (number: number) => string
  onPage: (number: number) => void
  onSelect: (selection: Selection) => void
  onPlace: (point: Point, fromKeyboard?: boolean) => void
  onMove: (selection: Selection, box: Box) => void
  onFields: () => void
  messages: Messages
}) {
  const canvas = preview?.canvas
  const stage = useRef<HTMLDivElement>(null)
  const mount = useCallback(
    (element: HTMLDivElement | null) => {
      if (canvas && element) element.replaceChildren(canvas)
    },
    [canvas]
  )

  function place(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail === 0) {
      onPlace({ left: 50, top: 50 }, true)
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    onPlace({
      left: (100 * (event.clientX - rect.left)) / rect.width,
      top: (100 * (event.clientY - rect.top)) / rect.height,
    })
  }

  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 sm:px-4">
        <CardTitle>{m.preview}</CardTitle>
        {fields.length > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={onFields}
            className="min-h-10 max-w-full touch-manipulation whitespace-normal lg:hidden"
          >
            <List aria-hidden="true" />
            {m.fields}
          </Button>
        )}
        <div className="ms-auto flex min-w-0 items-center gap-1 text-sm">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-10"
            disabled={page <= 1 || disabled}
            aria-label={m.previous}
            onClick={() => onPage(page - 1)}
          >
            <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
          </Button>
          <DocumentNumberInput
            aria-label={m.pageNumber}
            dir="ltr"
            min={1}
            max={total}
            value={page}
            onCommit={onPage}
            disabled={disabled}
            className="h-10 w-14 [appearance:textfield] px-1 text-center tabular-nums sm:w-16 [&::-webkit-inner-spin-button]:appearance-none"
          />
          <span className="whitespace-nowrap text-muted-foreground tabular-nums">
            {m.pageCount.replace("{total}", format(total))}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-10"
            disabled={page >= total || disabled}
            aria-label={m.next}
            onClick={() => onPage(page + 1)}
          >
            <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
          </Button>
        </div>
      </CardHeader>
      <div className="grid min-h-56 min-w-0 place-items-center bg-muted/60 p-3 sm:p-4">
        {preview ? (
          <div
            ref={stage}
            dir="ltr"
            className="relative w-full overflow-hidden bg-white shadow-sm"
            style={{
              aspectRatio: `${preview.view.width} / ${preview.view.height}`,
              maxWidth: Math.min(
                900,
                (720 * preview.view.width) / preview.view.height
              ),
            }}
          >
            <div
              ref={mount}
              role="img"
              aria-label={m.pageLabel.replace("{page}", format(page))}
              className="absolute inset-0 [&>canvas]:block [&>canvas]:size-full"
            />
            {placing && (
              <button
                type="button"
                aria-label={m.place.replace("{field}", m[placing])}
                disabled={disabled}
                className="absolute inset-0 cursor-crosshair outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                onClick={place}
              />
            )}
            {fields.flatMap((field) =>
              field.widgets
                .filter((widget) => widget.page === page)
                .map((widget) => (
                  <FieldMarker
                    key={widget.id}
                    field={field}
                    widget={widget}
                    selected={selected?.widget === widget.id}
                    disabled={disabled}
                    select={() =>
                      onSelect({ field: field.id, widget: widget.id })
                    }
                    move={(box) =>
                      onMove({ field: field.id, widget: widget.id }, box)
                    }
                    bounds={() => stage.current!.getBoundingClientRect()}
                    messages={m}
                  />
                ))
            )}
          </div>
        ) : (
          <p
            role="status"
            className="px-3 text-center text-sm text-muted-foreground"
          >
            {preview === null ? m.previewError : m.previewLoading}
          </p>
        )}
      </div>
    </Card>
  )
}

const movements = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
} as const

function FieldMarker({
  field,
  widget,
  selected,
  disabled,
  select,
  move,
  bounds,
  messages: m,
}: {
  field: DraftField
  widget: Widget
  selected: boolean
  disabled: boolean
  select: () => void
  move: (box: Box) => void
  bounds: () => DOMRect
  messages: Messages
}) {
  const drag = useRef<{
    x: number
    y: number
    box: Box
    width: number
    height: number
  } | null>(null)
  const { box } = widget
  const title =
    field.kind === "radio" ? widget.value : field.label || field.name
  function start(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return
    const { width, height } = bounds()
    drag.current = { x: event.clientX, y: event.clientY, box, width, height }
    event.currentTarget.setPointerCapture(event.pointerId)
    select()
  }
  function reposition(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current
    if (!start) return
    move(
      fitBox({
        ...start.box,
        left: start.box.left + (100 * (event.clientX - start.x)) / start.width,
        top: start.box.top + (100 * (event.clientY - start.y)) / start.height,
      })
    )
  }
  function keyboard(event: KeyboardEvent<HTMLButtonElement>) {
    const movement = movements[event.key as keyof typeof movements]
    if (!movement) return
    event.preventDefault()
    select()
    const [x, y] = movement
    move(
      fitBox(
        event.shiftKey
          ? { ...box, width: box.width + x, height: box.height + y }
          : { ...box, left: box.left + x, top: box.top + y }
      )
    )
  }
  return (
    <button
      type="button"
      disabled={disabled}
      title={title}
      aria-label={`${m[field.kind]} · ${title}`}
      aria-pressed={selected}
      onClick={select}
      onPointerDown={start}
      onPointerMove={reposition}
      onLostPointerCapture={() => {
        drag.current = null
      }}
      onKeyDown={keyboard}
      className={`absolute z-10 flex cursor-move touch-none items-center overflow-hidden border bg-sky-100/80 outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${selected ? "z-20 border-blue-700 ring-1 ring-blue-600" : "border-sky-600"} ${field.kind === "radio" ? "rounded-full" : "rounded-[2px]"}`}
      style={{
        left: `${box.left}%`,
        top: `${box.top}%`,
        width: `${box.width}%`,
        height: `${box.height}%`,
      }}
    >
      {(field.kind === "text" || field.kind === "dropdown") && (
        <span
          dir="auto"
          className="max-w-full truncate px-1 text-[10px] font-medium text-blue-950 sm:text-xs"
        >
          {title}
        </span>
      )}
    </button>
  )
}
