import { useEffect, useRef, useState } from "react"

import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { LayoutGrid, Plus, Trash2, X } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import {
  areaAt,
  areaNameFor,
  flexibleTrack,
  gapCss,
  gapValue,
  trackList,
  trackValue,
} from "../core/grid"

import type { Area, Cell, Layout } from "../core/grid"
import type { Messages } from "../messages"
import type { RefObject } from "react"

type PreviewProps = {
  layout: Layout
  anchor?: Cell
  activeArea?: Area
  overlaps: boolean
  messages: Messages
  onSelect: (cell: Cell) => void
  onCancel: () => void
  onRename: (area: Area, name: string) => void
  onRemove: (area: Area) => void
}

const areaColors = [
  "border-sky-300 bg-sky-100 text-sky-950 hover:bg-sky-200 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-100 dark:hover:bg-sky-900",
  "border-violet-300 bg-violet-100 text-violet-950 hover:bg-violet-200 dark:border-violet-800 dark:bg-violet-950 dark:text-violet-100 dark:hover:bg-violet-900",
  "border-emerald-300 bg-emerald-100 text-emerald-950 hover:bg-emerald-200 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-100 dark:hover:bg-emerald-900",
  "border-amber-300 bg-amber-100 text-amber-950 hover:bg-amber-200 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100 dark:hover:bg-amber-900",
]

function AreaEditor({
  area,
  areas,
  messages,
  inputRef,
  onCancel,
  onRename,
  onRemove,
}: {
  area: Area
  areas: Area[]
  messages: Messages
  inputRef: RefObject<HTMLInputElement | null>
  onCancel: () => void
  onRename: (area: Area, name: string) => void
  onRemove: (area: Area) => void
}) {
  const [name, setName] = useState(area.name)
  const [invalid, setInvalid] = useState(false)

  return (
    <form
      className="grid gap-2 rounded-lg border bg-muted/30 p-3"
      onSubmit={(event) => {
        event.preventDefault()
        const nextName = areaNameFor(name, areas, area.name)
        if (nextName === undefined) {
          setInvalid(true)
          return
        }
        setName(nextName)
        onRename(area, nextName)
      }}
    >
      <div className="flex flex-wrap items-end gap-1.5">
        <label className="grid min-w-20 flex-1 gap-1 text-sm font-medium">
          {messages.areaName}
          <Input
            ref={inputRef}
            dir="auto"
            spellCheck={false}
            value={name}
            aria-invalid={invalid}
            onChange={(event) => {
              setName(event.currentTarget.value)
              setInvalid(false)
            }}
          />
        </label>
        <Button type="submit" size="sm" variant="outline">
          {messages.renameArea}
        </Button>
        <Button
          type="button"
          size="icon-sm"
          variant="outline"
          onClick={() => onRemove(area)}
          title={messages.removeArea}
          aria-label={messages.removeArea}
        >
          <Trash2 aria-hidden="true" />
        </Button>
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          onClick={onCancel}
          title={messages.closeArea}
          aria-label={messages.closeArea}
        >
          <X aria-hidden="true" />
        </Button>
      </div>
      {invalid && (
        <p role="alert" className="text-sm text-destructive">
          {messages.nameError}
        </p>
      )}
    </form>
  )
}

export function GridPreview({
  layout,
  anchor,
  activeArea,
  overlaps,
  messages,
  onSelect,
  onCancel,
  onRename,
  onRemove,
}: PreviewProps) {
  const grid = useRef<HTMLDivElement>(null)
  const areaInput = useRef<HTMLInputElement>(null)
  const focusTarget = useRef<Cell | "editor" | null>(null)

  useEffect(() => {
    const target = focusTarget.current
    focusTarget.current = null
    if (target === "editor") {
      areaInput.current?.focus()
    } else if (target) {
      grid.current
        ?.querySelector<HTMLButtonElement>(
          `[data-grid-cell="${target.row}.${target.column}"]`
        )
        ?.focus()
    }
  })

  const template = {
    gridTemplateColumns: trackList(
      layout.columns.map((value) => trackValue(value) ?? flexibleTrack)
    ),
    gridTemplateRows: trackList(
      layout.rows.map((value) => trackValue(value) ?? flexibleTrack)
    ),
    gap: gapCss(gapValue(layout.rowGap) ?? 0, gapValue(layout.columnGap) ?? 0),
    minWidth: layout.columns.length * 28,
    minHeight: Math.max(224, layout.rows.length * 28),
  }
  const cells = layout.rows.flatMap((_, row) =>
    layout.columns.map((_, column) => ({ row: row + 1, column: column + 1 }))
  )

  return (
    <ToolPanelCard className="min-w-0">
      <CardHeader className="border-b pb-4">
        <h2 className="flex items-center gap-2 text-base font-medium">
          <LayoutGrid
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
          {messages.preview}
        </h2>
      </CardHeader>
      <ToolPanelCardContent className="gap-3">
        <div className="max-h-[26rem] overflow-auto rounded-lg border bg-muted/25 p-2.5">
          <div ref={grid} className="grid" style={template}>
            {cells.map((cell) => {
              const { row, column } = cell
              const area = areaAt(layout.areas, cell)
              if (
                area &&
                (area.start.row !== row || area.start.column !== column)
              )
                return null
              const selected = area
                ? area === activeArea
                : anchor?.row === row && anchor.column === column
              const label = messages.cell
                .replace("{row}", String(row))
                .replace("{column}", String(column))
              return (
                <button
                  key={`${row}.${column}`}
                  type="button"
                  data-grid-cell={`${row}.${column}`}
                  title={area?.name}
                  aria-label={area ? undefined : label}
                  aria-pressed={selected}
                  onClick={(event) => {
                    if (event.detail === 0 && (area || anchor)) {
                      focusTarget.current = "editor"
                    }
                    onSelect(cell)
                  }}
                  style={{
                    gridRow: `${row} / ${(area?.end.row ?? row) + 1}`,
                    gridColumn: `${column} / ${(area?.end.column ?? column) + 1}`,
                  }}
                  className={cn(
                    "grid min-h-0 min-w-0 cursor-pointer place-items-center overflow-hidden rounded-md border px-1 text-xs font-medium transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-ring",
                    area
                      ? areaColors[
                          layout.areas.indexOf(area) % areaColors.length
                        ]
                      : "border-dashed border-muted-foreground/35 text-muted-foreground hover:border-ring hover:bg-muted",
                    selected && "z-10 outline-2 outline-ring"
                  )}
                >
                  {area ? (
                    <bdi className="max-w-full truncate">{area.name}</bdi>
                  ) : (
                    <Plus aria-hidden="true" className="size-3.5" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {activeArea ? (
          <AreaEditor
            key={`${activeArea.start.row}.${activeArea.start.column}`}
            area={activeArea}
            areas={layout.areas}
            messages={messages}
            inputRef={areaInput}
            onCancel={() => {
              focusTarget.current = activeArea.start
              onCancel()
            }}
            onRename={onRename}
            onRemove={(area) => {
              focusTarget.current = area.start
              onRemove(area)
            }}
          />
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              role="status"
              className={cn(
                "text-sm text-muted-foreground",
                overlaps && "text-destructive"
              )}
            >
              {overlaps
                ? messages.overlapError
                : anchor
                  ? messages.pickEnd
                  : messages.pickStart}
            </p>
            {anchor && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  focusTarget.current = anchor
                  onCancel()
                }}
              >
                <X aria-hidden="true" data-icon="inline-start" />
                {messages.cancelArea}
              </Button>
            )}
          </div>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
