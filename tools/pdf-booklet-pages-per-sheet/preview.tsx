import { useCallback } from "react"
import { DocumentNumberInput } from "@workspace/ui/components/tool/document-number-input"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import {
  fitFrame,
  type Frame,
  type PointSize,
  type PrintPlan,
} from "./core/layout"
import type { SidePreview } from "./pdf"
import type { Messages } from "./types"

export type Side = "front" | "back"

export function PrintPreview({
  plan,
  sheetNumber,
  side,
  setSheet,
  setSide,
  pages,
  preview,
  format,
  messages,
}: {
  plan: PrintPlan
  sheetNumber: number
  side: Side
  setSheet: (sheet: number) => void
  setSide: (side: Side) => void
  pages: readonly (number | undefined)[]
  preview: SidePreview | null | undefined
  format: (number: number) => string
  messages: Messages
}) {
  const total = plan.sheets.length
  const doubleSided = Boolean(plan.sheets[sheetNumber - 1]!.back)
  const compactBadges = plan.frames.length > 4
  const title = messages.sheet
    .replace("{sheet}", format(sheetNumber))
    .replace("{total}", format(total))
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
            disabled={sheetNumber === 1}
            aria-label={messages.previous}
            onClick={() => setSheet(sheetNumber - 1)}
          >
            <ChevronLeft className="rtl:rotate-180" aria-hidden="true" />
          </Button>
          <DocumentNumberInput
            aria-label={messages.sheetNumber}
            dir="ltr"
            min={1}
            max={total}
            value={sheetNumber}
            onCommit={setSheet}
            className="h-10 w-16 [appearance:textfield] px-1 text-center tabular-nums [&::-webkit-inner-spin-button]:appearance-none"
          />
          <span className="whitespace-nowrap text-muted-foreground tabular-nums">
            {messages.sheetCount.replace("{total}", format(total))}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-10 shrink-0"
            disabled={sheetNumber === total}
            aria-label={messages.next}
            onClick={() => setSheet(sheetNumber + 1)}
          >
            <ChevronRight className="rtl:rotate-180" aria-hidden="true" />
          </Button>
        </div>
      </CardHeader>
      {doubleSided && (
        <div className="flex gap-1 border-b px-3 py-2">
          {(["front", "back"] as const).map((value) => (
            <Button
              key={value}
              type="button"
              variant={side === value ? "outline" : "ghost"}
              size="sm"
              className="min-h-10"
              aria-pressed={side === value}
              onClick={() => setSide(value)}
            >
              {messages[value]}
            </Button>
          ))}
        </div>
      )}
      <div className="grid min-h-44 min-w-0 place-items-center bg-muted/60 p-3 sm:p-4">
        {preview ? (
          <div
            role="group"
            aria-label={doubleSided ? `${title} · ${messages[side]}` : title}
            className="relative w-full overflow-hidden bg-white shadow-sm"
            style={{
              aspectRatio: `${plan.width} / ${plan.height}`,
              maxWidth: Math.min(820, (630 * plan.width) / plan.height),
            }}
          >
            {plan.frames.map((frame, index) => {
              const page = pages[index]
              const number = page === undefined ? undefined : format(page)
              return (
                <Tile
                  key={index}
                  sheet={plan}
                  frame={frame}
                  preview={preview[index]}
                  label={
                    number === undefined
                      ? messages.blank
                      : messages.page.replace("{page}", number)
                  }
                  badge={compactBadges ? number : undefined}
                />
              )
            })}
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
    </Card>
  )
}

function relative(frame: Frame, dim: PointSize) {
  return {
    left: `${(100 * frame.x) / dim.width}%`,
    top: `${(100 * frame.y) / dim.height}%`,
    width: `${(100 * frame.width) / dim.width}%`,
    height: `${(100 * frame.height) / dim.height}%`,
  }
}

function Tile({
  sheet,
  frame,
  preview,
  label,
  badge,
}: {
  sheet: PointSize
  frame: Frame
  preview: SidePreview[number]
  label: string
  badge?: string
}) {
  const canvas = preview?.canvas
  const mount = useCallback(
    (node: HTMLDivElement | null) => {
      if (node && canvas) node.replaceChildren(canvas)
    },
    [canvas]
  )
  return (
    <div
      className="absolute overflow-hidden border border-dashed border-slate-300"
      style={relative(frame, sheet)}
    >
      {preview && (
        <div
          role="img"
          aria-label={label}
          ref={mount}
          className="absolute [&>canvas]:block [&>canvas]:size-full"
          style={relative(
            fitFrame(
              { x: 0, y: 0, width: frame.width, height: frame.height },
              preview.view
            ),
            frame
          )}
        />
      )}
      <span
        aria-hidden={Boolean(preview)}
        className="pointer-events-none absolute start-0 top-0 max-w-full rounded-ee bg-slate-100/95 px-1 py-0.5 text-xs leading-none font-medium wrap-anywhere text-slate-700 tabular-nums"
      >
        {badge ?? label}
      </span>
    </div>
  )
}
