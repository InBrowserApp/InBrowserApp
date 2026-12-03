import { useRef, useState } from "react"

import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import { Input } from "@workspace/ui/components/ui/input"
import { Slider } from "@workspace/ui/components/ui/slider"
import {
  ChevronDown,
  Download,
  Layers,
  Redo2,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"

import { equipmentStyles, LightingBoard } from "./board"
import { createItem, itemLabel, presets, updateItem } from "./diagram"
import type {
  Diagram,
  Equipment,
  Item,
  Messages,
  Point,
  Preset,
} from "./diagram"
import { downloadDiagram } from "./export-png"

type History = {
  past: readonly Diagram[]
  items: Diagram
  future: readonly Diagram[]
}

export default function LightingDiagramEditor({
  messages: m,
}: {
  messages: Messages
}) {
  const [history, setHistory] = useState<History>({
    past: [],
    items: presets.threePoint,
    future: [],
  })
  const [selectedId, setSelectedId] = useState<number | null>(3)
  const [exportFailed, setExportFailed] = useState(false)
  const editor = useRef<string | null>(null)
  const boardRef = useRef<SVGSVGElement>(null)
  const { items, past, future } = history
  const selected = items.find((item) => item.id === selectedId)

  function commit(next: Diagram, group?: string) {
    if (next === items) return
    const sameEdit = group !== undefined && editor.current === group
    editor.current = group ?? null
    setHistory({
      past: sameEdit ? past : [...past, items],
      items: next,
      future: [],
    })
  }

  function undo() {
    const previous = past.at(-1)
    if (!previous) return
    editor.current = null
    setHistory({
      past: past.slice(0, -1),
      items: previous,
      future: [items, ...future],
    })
  }

  function redo() {
    const next = future[0]
    if (!next) return
    editor.current = null
    setHistory({ past: [...past, items], items: next, future: future.slice(1) })
  }

  function loadPreset(preset: Preset) {
    commit(presets[preset])
    setSelectedId(
      presets[preset].find((item) => item.role === "key")?.id ?? null
    )
  }

  function add(kind: Equipment) {
    const item = createItem(items, kind)
    commit([...items, item])
    setSelectedId(item.id)
  }

  function remove(id: number) {
    commit(items.filter((item) => item.id !== id))
    setSelectedId(null)
  }

  function move(id: number, { x, y }: Point) {
    const item = items.find((entry) => entry.id === id)
    if (item && (item.x !== x || item.y !== y)) {
      commit(updateItem(items, id, { x, y }))
    }
  }

  function edit(item: Item, patch: Partial<Item>, field: string) {
    commit(updateItem(items, item.id, patch), `${item.id}-${field}`)
  }

  function endEdit() {
    editor.current = null
  }

  async function download(format: "png" | "svg" = "png") {
    setExportFailed(false)
    try {
      await downloadDiagram(boardRef.current!, format)
    } catch {
      setExportFailed(true)
    }
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b p-3 sm:p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="h-auto min-h-9 whitespace-normal"
            >
              <Layers aria-hidden="true" data-icon="inline-start" />
              {m.setup}
              <ChevronDown aria-hidden="true" data-icon="inline-end" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-max max-w-[calc(100vw-2rem)]">
            <DropdownMenuGroup>
              {(Object.keys(presets) as Preset[]).map((preset) => (
                <DropdownMenuItem
                  key={preset}
                  onSelect={() => loadPreset(preset)}
                >
                  {m.presets[preset]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={undo}
            disabled={!past.length}
            aria-label={m.undo}
            title={m.undo}
          >
            <Undo2 aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={redo}
            disabled={!future.length}
            aria-label={m.redo}
            title={m.redo}
          >
            <Redo2 aria-hidden="true" />
          </Button>
          <Button
            onClick={() => void download()}
            disabled={!items.length}
            className="h-auto min-h-9 whitespace-normal"
          >
            <Download aria-hidden="true" data-icon="inline-start" />
            {m.download}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => void download("svg")}
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.downloadSvg}
          </Button>
        </div>
      </div>
      {exportFailed && (
        <Alert variant="destructive" className="rounded-none border-0 border-b">
          <AlertDescription>{m.downloadFailed}</AlertDescription>
        </Alert>
      )}
      <div className="grid min-w-0 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="min-w-0 border-b lg:border-e lg:border-b-0">
          <LightingBoard
            boardRef={boardRef}
            items={items}
            messages={m}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onMove={move}
            onRemove={remove}
          />
          <p className="px-3 py-3 text-xs text-muted-foreground sm:px-4">
            {m.dragHint}
          </p>
        </div>
        <div className="flex min-w-0 flex-col gap-5 p-3 sm:p-4">
          <fieldset className="min-w-0">
            <legend className="mb-3 text-sm font-semibold">
              {m.addEquipment}
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
              {(Object.keys(equipmentStyles) as Equipment[]).map((kind) => {
                const Icon = equipmentStyles[kind].icon
                return (
                  <Button
                    key={kind}
                    variant="outline"
                    onClick={() => add(kind)}
                    className="h-auto min-h-10 justify-start whitespace-normal"
                  >
                    <Icon aria-hidden="true" data-icon="inline-start" />
                    <span className="min-w-0 text-start break-words">
                      {m.equipment[kind]}
                    </span>
                  </Button>
                )
              })}
            </div>
          </fieldset>
          {selected && (
            <fieldset className="flex min-w-0 flex-col gap-3 border-t pt-2">
              <legend className="max-w-full px-1 text-sm font-semibold break-words">
                {itemLabel(selected, m)}
              </legend>
              <label className="flex flex-col gap-1.5 text-sm">
                {m.label}
                <Input
                  dir="auto"
                  value={selected.label ?? ""}
                  placeholder={itemLabel({ ...selected, label: "" }, m)}
                  onChange={(event) =>
                    edit(
                      selected,
                      {
                        label: event.currentTarget.value.replace(
                          /[\p{Cc}\uFFFE\uFFFF]/gu,
                          ""
                        ),
                      },
                      "label"
                    )
                  }
                  onBlur={endEdit}
                />
              </label>
              {selected.kind !== "subject" && (
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span>{m.angle}</span>
                    <span
                      dir="ltr"
                      className="font-mono text-xs text-muted-foreground tabular-nums"
                    >
                      {selected.angle}°
                    </span>
                  </div>
                  <Slider
                    aria-label={m.angle}
                    aria-valuetext={`${selected.angle}°`}
                    dir="ltr"
                    min={0}
                    max={359}
                    value={[selected.angle]}
                    onValueChange={([angle]) =>
                      edit(selected, { angle }, "angle")
                    }
                    onValueCommit={endEdit}
                    onBlur={endEdit}
                    className="py-2.5"
                  />
                </div>
              )}
              <Button
                variant="ghost"
                className="self-start"
                onClick={() => remove(selected.id)}
              >
                <Trash2 aria-hidden="true" data-icon="inline-start" />
                {m.delete}
              </Button>
            </fieldset>
          )}
        </div>
      </div>
    </div>
  )
}
