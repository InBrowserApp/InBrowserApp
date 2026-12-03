import { useReducer, useRef, useState, type KeyboardEvent } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/ui/dropdown-menu"
import {
  ChevronDown,
  Download,
  DraftingCompass,
  FlaskConical,
  Grid2X2,
  Redo2,
  Undo2,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exportPng } from "@workspace/ui/lib/svg-to-png"

import { Board } from "./board"
import { Inspector } from "./controls"
import {
  addPart,
  examples,
  height,
  kinds,
  width,
  type Kind,
  type Part,
  type Scene,
} from "./core/scene"
import { PaletteIcon } from "./drawing"
import type Messages from "./messages/en.json"

type History = { past: Scene[]; present: Scene; future: Scene[] }
type Action =
  | { type: "undo" | "redo" }
  | { type: "edit"; apply: (scene: Scene) => Scene }

function updateHistory(history: History, action: Action): History {
  const { past, present, future } = history
  switch (action.type) {
    case "edit":
      return {
        past: [...past, present],
        present: action.apply(present),
        future: [],
      }
    case "undo": {
      const previous = past.at(-1)
      return previous
        ? {
            past: past.slice(0, -1),
            present: previous,
            future: [present, ...future],
          }
        : history
    }
    case "redo": {
      const [next, ...remaining] = future
      return next
        ? { past: [...past, present], present: next, future: remaining }
        : history
    }
  }
}

const presets = ["focus", "reflect", "spread", "relay", "blank"] as const

function svgBlob(board: SVGSVGElement) {
  const image = board.cloneNode(true) as SVGSVGElement
  image.querySelectorAll("[data-editor]").forEach((element) => element.remove())
  image.setAttribute("width", String(width))
  image.setAttribute("height", String(height))
  return new Blob([new XMLSerializer().serializeToString(image)], {
    type: "image/svg+xml",
  })
}

export default function Client({ messages: m }: { messages: typeof Messages }) {
  const [history, dispatch] = useReducer(updateHistory, {
    past: [],
    present: examples.focus,
    future: [],
  })
  const [selected, select] = useState<number | null>(2)
  const [showGrid, setShowGrid] = useState(true)
  const [showGuides, setShowGuides] = useState(true)
  const [downloadError, setDownloadError] = useState(false)
  const board = useRef<SVGSVGElement>(null)
  const scene = history.present
  const item = scene.find((entry) => entry.id === selected)

  function edit(apply: (current: Scene) => Scene) {
    dispatch({ type: "edit", apply })
  }

  function add(kind: Kind) {
    const entry = addPart(scene, kind)
    edit((current) => [...current, entry])
    select(entry.id)
  }

  function update(id: number, changes: Partial<Part>) {
    edit((current) =>
      current.map((entry) =>
        entry.id === id ? { ...entry, ...changes } : entry
      )
    )
  }

  function remove(id: number) {
    edit((current) => current.filter((entry) => entry.id !== id))
    select(null)
    board.current?.focus({ preventScroll: true })
  }

  function load(key: (typeof presets)[number]) {
    const example = examples[key]
    if (scene !== example) edit(() => example)
    select(example[1]?.id ?? null)
  }

  function shortcut(event: KeyboardEvent<HTMLDivElement>) {
    if (!(event.metaKey || event.ctrlKey) || event.altKey) return
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLSelectElement
    )
      return
    const key = event.key.toLowerCase()
    if (key === "z" || key === "y") {
      event.preventDefault()
      dispatch({ type: key === "y" || event.shiftKey ? "redo" : "undo" })
    }
  }

  async function download(format: "svg" | "png") {
    const svg = svgBlob(board.current!)
    setDownloadError(false)
    if (format === "svg") {
      downloadBlob(svg, "ray-diagram.svg")
      return
    }
    const url = URL.createObjectURL(svg)
    try {
      downloadBlob(await exportPng(url), "ray-diagram.png")
    } catch {
      setDownloadError(true)
    } finally {
      URL.revokeObjectURL(url)
    }
  }

  return (
    <div
      role="group"
      className="overflow-hidden rounded-xl border bg-background"
      onKeyDown={shortcut}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="outline" size="lg">
                <FlaskConical aria-hidden="true" data-icon="inline-start" />
                {m.examples}
                <ChevronDown aria-hidden="true" data-icon="inline-end" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {presets.map((key) => (
                <DropdownMenuItem key={key} onSelect={() => load(key)}>
                  {m[key]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            title={m.undo}
            aria-label={m.undo}
            disabled={!history.past.length}
            onClick={() => dispatch({ type: "undo" })}
          >
            <Undo2 className="rtl:-scale-x-100" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            title={m.redo}
            aria-label={m.redo}
            disabled={!history.future.length}
            onClick={() => dispatch({ type: "redo" })}
          >
            <Redo2 className="rtl:-scale-x-100" aria-hidden="true" />
          </Button>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" size="lg" disabled={!scene.length}>
              <Download aria-hidden="true" data-icon="inline-start" />
              {m.download}
              <ChevronDown aria-hidden="true" data-icon="inline-end" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => void download("png")}>
              {m.downloadPng}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => void download("svg")}>
              {m.downloadSvg}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {downloadError && (
        <p role="alert" className="border-b px-4 py-2 text-sm text-destructive">
          {m.downloadError}
        </p>
      )}
      <div className="border-b px-3 py-3 sm:px-4">
        <p className="mb-2 text-sm font-medium">{m.components}</p>
        <div
          role="group"
          aria-label={m.components}
          className="grid grid-cols-3 gap-1.5 min-[390px]:grid-cols-4 md:grid-cols-7"
        >
          {kinds.map((kind) => (
            <Button
              key={kind}
              type="button"
              variant="outline"
              className="h-auto min-h-12 min-w-0 flex-col gap-1 px-1.5 py-1.5 text-center text-xs leading-tight break-words whitespace-normal sm:flex-row sm:gap-1.5 sm:text-start"
              onClick={() => add(kind)}
            >
              <PaletteIcon kind={kind} />
              <span className="min-w-0 [overflow-wrap:anywhere]">
                {m[kind]}
              </span>
            </Button>
          ))}
        </div>
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-1 border-b px-3 py-1.5 sm:px-4">
            <p className="text-sm font-semibold">{m.diagram}</p>
            <div className="flex flex-wrap gap-1">
              <Button
                type="button"
                variant={showGuides ? "secondary" : "ghost"}
                size="sm"
                aria-pressed={showGuides}
                onClick={() => setShowGuides(!showGuides)}
              >
                <DraftingCompass aria-hidden="true" data-icon="inline-start" />
                {m.guides}
              </Button>
              <Button
                type="button"
                variant={showGrid ? "secondary" : "ghost"}
                size="sm"
                aria-pressed={showGrid}
                onClick={() => setShowGrid(!showGrid)}
              >
                <Grid2X2 aria-hidden="true" data-icon="inline-start" />
                {m.grid}
              </Button>
            </div>
          </div>
          <div className="relative">
            <Board
              board={board}
              scene={scene}
              selected={selected}
              showGrid={showGrid}
              showGuides={showGuides}
              messages={m}
              onSelect={select}
              onUpdate={update}
              onRemove={remove}
            />
            {!scene.length && (
              <div className="pointer-events-none absolute inset-0 grid place-items-center p-4">
                <p className="rounded-lg border bg-background px-3 py-2 text-center text-sm text-muted-foreground">
                  {m.emptyHint}
                </p>
              </div>
            )}
          </div>
          <p className="border-t px-3 py-2.5 text-xs text-muted-foreground sm:px-4">
            {m.moveHint}
          </p>
        </div>
        <Inspector
          scene={scene}
          item={item}
          messages={m}
          select={select}
          update={update}
          remove={remove}
        />
      </div>
    </div>
  )
}
