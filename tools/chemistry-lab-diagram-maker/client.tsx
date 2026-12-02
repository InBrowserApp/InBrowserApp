import { useId, useReducer, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import { Input } from "@workspace/ui/components/ui/input"
import {
  ChevronDown,
  Download,
  FlaskConical,
  Redo2,
  RotateCw,
  Trash2,
  Undo2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import { Board, diagramSvg, EquipmentDrawing, type Messages } from "./board"
import {
  addEquipment,
  replaceItem,
  rotate,
  place,
  templates,
  type Diagram,
  type Item,
  type Point,
} from "./core/diagram"
import { equipment, type Equipment } from "./core/equipment"
import { initHistory, updateHistory } from "./core/history"

const kinds = Object.keys(equipment) as Equipment[]

export default function Client({ messages: m }: { messages: Messages }) {
  const [history, dispatch] = useReducer(
    updateHistory,
    templates.filtration,
    initHistory
  )
  const [selected, select] = useState<number | null>(null)
  const drawing = useRef<SVGGElement | null>(null)
  const labelId = useId()
  const diagram = history.present
  const item = diagram.find(({ id }) => id === selected)

  function save(next: Diagram) {
    dispatch({ type: "edit", diagram: next })
  }

  function replace(next: Diagram) {
    save(next)
    select(null)
  }

  function add(kind: Equipment) {
    const part = addEquipment(diagram, kind)
    save([...diagram, part])
    select(part.id)
  }

  function update(part: Item) {
    save(replaceItem(diagram, part))
  }

  function move(id: number, point: Point) {
    const part = diagram.find((entry) => entry.id === id)
    if (!part) return
    const next = place(part, point)
    if (next !== part) update(next)
  }

  function remove(id: number) {
    save(diagram.filter((part) => part.id !== id))
    select(null)
  }

  function label(part: Item, value: string) {
    const next = value.trim()
    if (next !== part.label) update({ ...part, label: next })
  }

  function download() {
    const file = new Blob([diagramSvg(drawing.current!)], {
      type: "image/svg+xml",
    })
    downloadBlob(file, "chemistry-lab-diagram.svg")
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b p-3 sm:px-4">
        <div className="flex flex-wrap items-center gap-1">
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={m.undo}
            title={m.undo}
            disabled={!history.previous.length}
            onClick={() => dispatch({ type: "undo" })}
          >
            <Undo2 aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={m.redo}
            title={m.redo}
            disabled={!history.next.length}
            onClick={() => dispatch({ type: "redo" })}
          >
            <Redo2 aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={m.clear}
            title={m.clear}
            disabled={!diagram.length}
            onClick={() => replace([])}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="lg">
                <FlaskConical aria-hidden="true" />
                {m.templates}
                <ChevronDown aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => replace(templates.filtration)}>
                {m.filtration}
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => replace(templates.titration)}>
                {m.titration}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button size="lg" onClick={download} disabled={!diagram.length}>
            <Download aria-hidden="true" />
            {m.download}
          </Button>
        </div>
      </div>
      <div className="grid lg:grid-cols-[14rem_minmax(0,1fr)]">
        <div
          role="group"
          aria-label={m.equipment}
          className="min-w-0 border-b p-3 lg:border-e lg:border-b-0 lg:p-4"
        >
          <p className="mb-2 text-sm font-medium">{m.equipment}</p>
          <div className="grid auto-cols-[4.5rem] grid-flow-col gap-1.5 overflow-x-auto p-0.5 sm:grid-flow-row sm:grid-cols-5 sm:overflow-visible sm:p-0 lg:grid-cols-2">
            {kinds.map((kind) => {
              const { width, height } = equipment[kind]
              return (
                <Button
                  key={kind}
                  variant="outline"
                  className="h-auto min-h-16 min-w-0 flex-col gap-1 py-1.5 text-center text-xs leading-tight [overflow-wrap:anywhere] whitespace-normal"
                  onClick={() => add(kind)}
                >
                  <svg
                    aria-hidden="true"
                    viewBox={`${-width / 2 - 4} ${-height / 2 - 4} ${width + 8} ${height + 8}`}
                    className="size-9 text-foreground"
                  >
                    <EquipmentDrawing kind={kind} palette />
                  </svg>
                  {m[kind]}
                </Button>
              )
            })}
          </div>
        </div>
        <div className="min-w-0 bg-muted/20">
          <Board
            diagram={diagram}
            selected={selected}
            messages={m}
            drawingRef={drawing}
            select={select}
            move={move}
            remove={remove}
          />
          {item && (
            <div className="flex flex-wrap items-end gap-2 border-t bg-background p-3 sm:px-4">
              <div className="grid min-w-0 flex-1 basis-36 gap-1">
                <label htmlFor={labelId} className="text-xs font-medium">
                  {m.label}
                </label>
                <Input
                  id={labelId}
                  key={`${item.id}:${item.label}`}
                  defaultValue={item.label}
                  maxLength={72}
                  onBlur={(event) => label(item, event.currentTarget.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") event.currentTarget.blur()
                  }}
                  dir="auto"
                />
              </div>
              <Button
                variant="outline"
                size="lg"
                onClick={() => update(rotate(item))}
              >
                <RotateCw aria-hidden="true" />
                {m.rotate}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => remove(item.id)}
              >
                <Trash2 aria-hidden="true" />
                {m.remove}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
