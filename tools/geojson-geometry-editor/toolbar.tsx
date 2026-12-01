import { Button } from "@workspace/ui/components/ui/button"
import {
  Check,
  Download,
  MapPin,
  Redo2,
  Route,
  Square,
  Undo2,
  X,
} from "@workspace/ui/icons"
import type { Geometry, Position } from "geojson"
import type { Messages } from "./client"
import { canFinishDrawing, drawingGeometry, type DrawType } from "./geometry"

export type Draft = { type: DrawType; points: Position[] }

const shapes = [
  ["point", MapPin],
  ["line", Route],
  ["polygon", Square],
] as const

export function Toolbar({
  messages,
  draft,
  setDraft,
  canUndo,
  canRedo,
  finish,
  undo,
  redo,
  download,
}: Readonly<{
  messages: Messages
  draft?: Draft
  setDraft: (draft?: Draft) => void
  canUndo: boolean
  canRedo: boolean
  finish: (geometry: Geometry) => void
  undo: () => void
  redo: () => void
  download: () => void
}>) {
  const hint = draft && messages[`${draft.type}Hint`]
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex basis-full flex-wrap gap-2 sm:basis-auto">
          {shapes.map(([type, Icon]) => (
            <Button
              key={type}
              variant={draft?.type === type ? "secondary" : "outline"}
              className="min-h-10"
              aria-pressed={draft?.type === type}
              onClick={() => {
                if (draft?.type !== type) setDraft({ type, points: [] })
              }}
            >
              <Icon aria-hidden="true" />
              {messages[type]}
            </Button>
          ))}
        </div>
        <div className="flex shrink-0 gap-1">
          <Button
            variant="ghost"
            size="icon"
            title={messages.undo}
            aria-label={messages.undo}
            disabled={!canUndo || !!draft}
            onClick={undo}
          >
            <Undo2 aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            title={messages.redo}
            aria-label={messages.redo}
            disabled={!canRedo || !!draft}
            onClick={redo}
          >
            <Redo2 aria-hidden="true" />
          </Button>
        </div>
        <Button
          className="ms-auto min-h-11 flex-1 sm:min-h-0 sm:flex-none"
          disabled={!!draft}
          onClick={download}
        >
          <Download aria-hidden="true" />
          {messages.download}
        </Button>
      </div>
      {draft && (
        <div className="flex flex-wrap items-center gap-2 rounded-md border bg-muted/25 p-3">
          <p role="status" className="min-w-0 basis-full text-sm">
            {hint}
            <span className="mt-1 block text-xs text-muted-foreground">
              {messages.keyboardDraw}
            </span>
          </p>
          {draft.type !== "point" && (
            <>
              <Button
                disabled={!canFinishDrawing(draft.type, draft.points)}
                onClick={() =>
                  finish(drawingGeometry(draft.type, draft.points))
                }
              >
                <Check aria-hidden="true" />
                {messages.finish}
              </Button>
              <Button
                variant="outline"
                disabled={!draft.points.length}
                onClick={() =>
                  setDraft({ ...draft, points: draft.points.slice(0, -1) })
                }
              >
                {messages.removeLast}
              </Button>
            </>
          )}
          <Button variant="ghost" onClick={() => setDraft(undefined)}>
            <X aria-hidden="true" />
            {messages.cancel}
          </Button>
        </div>
      )}
    </>
  )
}
