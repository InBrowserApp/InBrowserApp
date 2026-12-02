import { Button } from "@workspace/ui/components/ui/button"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import {
  Highlighter,
  MousePointer2,
  Pencil,
  Redo2,
  Text,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"
import type { Annotator } from "./annotator"
import type { MarkState, Messages } from "./types"

const tools = [
  ["select", MousePointer2],
  ["highlight", Highlighter],
  ["text", Text],
  ["draw", Pencil],
] as const

export function MarkToolbar({
  editor,
  state,
  messages: m,
  disabled,
}: {
  editor: Annotator
  state: MarkState
  messages: Messages
  disabled: boolean
}) {
  const { tool, settings } = state
  const color = {
    highlight: "highlightColor",
    text: "textColor",
    draw: "drawColor",
  } as const
  const width = tool === "text" ? "textSize" : "strokeWidth"
  return (
    <fieldset
      aria-label={m.tools}
      disabled={disabled}
      className="grid min-w-0 shrink-0 gap-1.5 border-b px-2 py-2 sm:px-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-1">
        <div className="flex w-full min-w-0 gap-0.5 sm:w-auto sm:flex-wrap sm:items-center sm:gap-1">
          {tools.map(([name, Icon]) => (
            <Button
              key={name}
              type="button"
              variant={name === tool ? "secondary" : "ghost"}
              aria-pressed={name === tool}
              className="h-auto min-h-12 min-w-10 flex-[1_1_min-content] flex-col gap-0.5 px-0.5 py-1 text-xs leading-tight whitespace-normal sm:min-h-10 sm:flex-none sm:flex-row sm:gap-1.5 sm:px-2 sm:text-sm"
              onClick={(event) => editor.select(name, event.detail === 0)}
            >
              <Icon aria-hidden="true" />
              <span className="min-w-0 wrap-break-word">{m[name]}</span>
            </Button>
          ))}
        </div>
        <div className="ms-auto flex items-center gap-0.5">
          <DocumentIconButton
            label={m.undo}
            disabled={!state.canUndo}
            onClick={() => editor.act("undo")}
          >
            <Undo2 aria-hidden="true" className="rtl:scale-x-[-1]" />
          </DocumentIconButton>
          <DocumentIconButton
            label={m.redo}
            disabled={!state.canRedo}
            onClick={() => editor.act("redo")}
          >
            <Redo2 aria-hidden="true" className="rtl:scale-x-[-1]" />
          </DocumentIconButton>
          <DocumentIconButton
            label={m.delete}
            disabled={!state.hasSelection}
            onClick={() => editor.act("delete")}
          >
            <Trash2 aria-hidden="true" />
          </DocumentIconButton>
        </div>
      </div>
      {tool !== "select" && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <label className="inline-flex min-h-9 items-center gap-1.5">
            {m.color}
            <input
              type="color"
              className="size-8 cursor-pointer rounded border bg-background p-0.5"
              value={settings[color[tool]]}
              onChange={(event) =>
                editor.set(color[tool], event.currentTarget.value)
              }
            />
          </label>
          {tool !== "highlight" && (
            <label className="inline-flex min-h-9 items-center gap-1.5">
              {m[width]}
              <input
                type="range"
                min={tool === "text" ? 6 : 1}
                max={tool === "text" ? 72 : 20}
                className="w-20 accent-primary"
                value={settings[width]}
                onChange={(event) =>
                  editor.set(width, event.currentTarget.valueAsNumber)
                }
              />
              <span
                dir="ltr"
                className="min-w-4 text-muted-foreground tabular-nums"
              >
                {settings[width]}
              </span>
            </label>
          )}
          <p className="text-xs text-muted-foreground">{m[`${tool}Hint`]}</p>
        </div>
      )}
    </fieldset>
  )
}
