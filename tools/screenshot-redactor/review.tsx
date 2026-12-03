import { useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Check, Eye, Hand, Maximize2, X, ZoomIn } from "@workspace/ui/icons"
import type messagesEn from "./messages/en.json"
import type { Cover } from "./regions"
import { Stage } from "./stage"

export function Review({
  stageKey,
  file,
  covers,
  reviewed,
  locked,
  exporting,
  hasNext,
  m,
  number,
  onEdit,
  onConfirm,
  onRemove,
}: {
  stageKey: number
  file: File
  covers: readonly Cover[]
  reviewed: boolean
  locked: boolean
  exporting: boolean
  hasNext: boolean
  m: typeof messagesEn
  number: Intl.NumberFormat
  onEdit: (change: (covers: readonly Cover[]) => Cover[]) => void
  onConfirm: () => void
  onRemove: () => void
}) {
  const [originalKey, setOriginalKey] = useState<number>()
  const [highlight, setHighlight] = useState<{
    stageKey: number
    index: number
  }>()
  const highlighted = highlight?.stageKey === stageKey ? highlight.index : null
  const [zoomKey, setZoomKey] = useState<number>()
  const [panKey, setPanKey] = useState<number>()
  const original = originalKey === stageKey
  const zoomed = zoomKey === stageKey
  const panning = zoomed && panKey === stageKey

  return (
    <ToolPanelCard className="min-w-0">
      <ToolPanelCardContent className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="min-w-0 font-semibold [overflow-wrap:anywhere]">
            <bdi>{file.name}</bdi>
          </h2>
          <div className="flex flex-wrap gap-1">
            <Button
              type="button"
              variant="outline"
              className="min-h-10 sm:min-h-8"
              onClick={() => {
                setZoomKey(zoomed ? undefined : stageKey)
                setPanKey(zoomed ? undefined : stageKey)
              }}
            >
              {zoomed ? (
                <Maximize2 aria-hidden="true" />
              ) : (
                <ZoomIn aria-hidden="true" />
              )}
              {zoomed ? m.fit : m.zoomIn}
            </Button>
            {zoomed && (
              <Button
                type="button"
                variant={panning ? "secondary" : "outline"}
                aria-pressed={panning}
                className="min-h-10 sm:min-h-8"
                onClick={() => setPanKey(panning ? undefined : stageKey)}
              >
                <Hand aria-hidden="true" data-icon="inline-start" />
                {m.pan}
              </Button>
            )}
            <Button
              type="button"
              variant={original ? "secondary" : "outline"}
              aria-pressed={original}
              className="min-h-10 sm:min-h-8"
              disabled={covers.length === 0}
              onClick={() => setOriginalKey(original ? undefined : stageKey)}
            >
              <Eye aria-hidden="true" data-icon="inline-start" />
              {m.original}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-10 sm:size-8"
              aria-label={m.removeScreenshot}
              title={m.removeScreenshot}
              disabled={locked}
              onClick={onRemove}
            >
              <X aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div inert={exporting} className="grid min-w-0 gap-3">
          <Stage
            key={stageKey}
            file={file}
            covers={covers}
            original={original}
            highlighted={highlighted}
            label={m.editor}
            hint={panning ? m.panHint : m.drawHint}
            zoomed={zoomed}
            panning={panning}
            onCover={(cover) => {
              setOriginalKey(undefined)
              onEdit((list) => [...list, cover])
            }}
          />
        </div>
        <div className="grid gap-2 border-t pt-3">
          <h3 className="text-sm font-medium">{m.covers}</h3>
          {covers.length ? (
            <ul className="flex max-h-32 flex-wrap gap-2 overflow-y-auto">
              {covers.map(({ kind }, index) => (
                <li
                  key={index}
                  className="flex min-h-9 items-center rounded-md border bg-muted/35 text-sm"
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-pressed={highlighted === index}
                    className="h-auto min-h-9 justify-start text-start font-normal whitespace-normal"
                    onClick={() =>
                      setHighlight(
                        highlighted === index ? undefined : { stageKey, index }
                      )
                    }
                  >
                    {number.format(index + 1)}. {m[kind]}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    disabled={exporting}
                    aria-label={m.removeCover.replace(
                      "{number}",
                      number.format(index + 1)
                    )}
                    onClick={() => {
                      setHighlight(undefined)
                      onEdit((items) => items.filter((_, i) => i !== index))
                    }}
                  >
                    <X aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">{m.noCovers}</p>
          )}
        </div>
        <Button
          type="button"
          className="min-h-10 self-start sm:min-h-8"
          disabled={reviewed || locked}
          onClick={() => {
            setOriginalKey(undefined)
            onConfirm()
          }}
        >
          <Check aria-hidden="true" data-icon="inline-start" />
          {reviewed ? m.reviewed : hasNext ? m.confirmNext : m.confirm}
        </Button>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
