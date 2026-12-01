import { useId } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ChevronUp, ChevronDown, RotateCcw, Trash2 } from "@workspace/ui/icons"
import { useObjectUrl } from "@workspace/ui/lib/use-object-url"
import type { Trim } from "../core/stitch"
import type { Screenshot } from "../images"
import type { Messages } from "../messages"

export type Overlap = { amount: number; max: number; review: boolean }

function Row({
  screenshot,
  index,
  count,
  showWidth,
  overlap,
  messages: m,
  onMove,
  onRemove,
  onOverlap,
}: {
  screenshot: Screenshot
  index: number
  count: number
  showWidth: boolean
  overlap?: Overlap
  messages: Messages
  onMove: (index: number, offset: number) => void
  onRemove: (index: number) => void
  onOverlap: (index: number, newOverlap: number) => void
}) {
  const url = useObjectUrl(screenshot.file)
  const control = useId()
  return (
    <li
      className="grid gap-2 rounded-lg border p-3"
      aria-label={screenshot.file.name}
    >
      <div className="flex items-center gap-2">
        {url && (
          <img
            src={url}
            alt=""
            className="size-11 shrink-0 rounded-xs bg-muted object-cover object-top"
          />
        )}
        <div className="min-w-0 flex-1">
          <bdi className="text-sm font-medium wrap-anywhere">
            {screenshot.file.name}
          </bdi>
          {showWidth && (
            <p dir="ltr" className="text-xs text-muted-foreground">
              {screenshot.width} px
            </p>
          )}
        </div>
        <div className="flex shrink-0 gap-1">
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="size-10 shrink-0 sm:size-8"
            disabled={index === 0}
            aria-label={m.moveUp}
            onClick={() => onMove(index, -1)}
          >
            <ChevronUp aria-hidden="true" />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="size-10 shrink-0 sm:size-8"
            disabled={index === count - 1}
            aria-label={m.moveDown}
            onClick={() => onMove(index, 1)}
          >
            <ChevronDown aria-hidden="true" />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="size-10 shrink-0 sm:size-8"
            aria-label={m.remove}
            onClick={() => onRemove(index)}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
      </div>
      {overlap && (
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label className="text-xs" htmlFor={control}>
              {m.overlap}
            </Label>
            <Input
              id={control}
              type="number"
              min={0}
              max={overlap.max}
              step={1}
              dir="ltr"
              className="min-h-10 w-24 sm:min-h-8"
              value={overlap.amount}
              onChange={(event) =>
                onOverlap(index, event.currentTarget.valueAsNumber || 0)
              }
            />
          </div>
          {overlap.review && (
            <p className="text-xs text-muted-foreground">{m.reviewOverlap}</p>
          )}
        </div>
      )}
    </li>
  )
}

export function ScreenshotQueue({
  screenshots,
  showWidths,
  overlaps,
  messages: m,
  onMove,
  onRemove,
  onOverlap,
  trim,
  maxTrim,
  onTrim,
  onResetOverlaps,
}: {
  screenshots: Screenshot[]
  showWidths: boolean
  overlaps: Overlap[]
  messages: Messages
  onMove: (index: number, offset: number) => void
  onRemove: (index: number) => void
  onOverlap: (index: number, overlap: number) => void
  trim: Trim
  maxTrim: number
  onTrim: (side: keyof Trim, height: number) => void
  onResetOverlaps?: () => void
}) {
  const topId = useId()
  const bottomId = useId()
  return (
    <ToolPanelCard>
      <ToolPanelCardContent className="gap-4">
        <h2 className="font-semibold">{m.screenshots}</h2>
        {overlaps.length > 0 && (
          <details className="rounded-md border bg-muted/25 p-3">
            <summary className="cursor-pointer text-sm font-medium">
              {m.fixedBars}
            </summary>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label className="text-xs" htmlFor={topId}>
                  {m.top}
                </Label>
                <Input
                  id={topId}
                  type="number"
                  min={0}
                  max={maxTrim - trim.bottom}
                  step={1}
                  dir="ltr"
                  className="min-h-10 sm:min-h-8"
                  value={trim.top}
                  onChange={(event) =>
                    onTrim("top", event.currentTarget.valueAsNumber || 0)
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label className="text-xs" htmlFor={bottomId}>
                  {m.bottom}
                </Label>
                <Input
                  id={bottomId}
                  type="number"
                  min={0}
                  max={maxTrim - trim.top}
                  step={1}
                  dir="ltr"
                  className="min-h-10 sm:min-h-8"
                  value={trim.bottom}
                  onChange={(event) =>
                    onTrim("bottom", event.currentTarget.valueAsNumber || 0)
                  }
                />
              </div>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{m.trimHint}</p>
          </details>
        )}
        <ol className="grid gap-2">
          {screenshots.map((screenshot, index) => (
            <Row
              key={screenshot.id}
              screenshot={screenshot}
              index={index}
              count={screenshots.length}
              showWidth={showWidths}
              overlap={overlaps[index - 1]}
              messages={m}
              onMove={onMove}
              onRemove={onRemove}
              onOverlap={onOverlap}
            />
          ))}
        </ol>
        {onResetOverlaps && (
          <Button
            type="button"
            variant="outline"
            className="h-auto min-h-11 self-start whitespace-normal sm:min-h-8"
            onClick={onResetOverlaps}
          >
            <RotateCcw aria-hidden="true" /> {m.resetOverlaps}
          </Button>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
