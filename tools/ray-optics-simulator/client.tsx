import { useReducer, useRef, useState, type KeyboardEvent } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { DraftingCompass, Grid2X2 } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { exportPng } from "@workspace/ui/lib/svg-to-png"
import { cn } from "@workspace/ui/lib/utils"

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
import { Toolbar } from "./toolbar"
import { useEditorFullscreen } from "./use-editor-fullscreen"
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
  const fullscreen = useEditorFullscreen()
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

  function load(key: keyof typeof examples) {
    const example = examples[key]
    if (scene !== example) edit(() => example)
    select(example[1]?.id ?? null)
  }

  function shortcut(event: KeyboardEvent<HTMLDivElement>) {
    if (fullscreen.active && event.key === "Tab") {
      fullscreen.wrapTab(event)
      return
    }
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
      ref={fullscreen.ref}
      role="group"
      {...(fullscreen.active && {
        role: "dialog",
        "aria-modal": true,
        "aria-label": m.diagram,
      })}
      className={cn(
        "bg-background",
        fullscreen.active
          ? "flex h-dvh w-full flex-col overflow-y-auto overscroll-contain"
          : "overflow-hidden rounded-xl border",
        fullscreen.fallback && "fixed inset-0 z-50"
      )}
      onKeyDown={shortcut}
      onBlur={fullscreen.keepFocus}
    >
      <Toolbar
        messages={m}
        canUndo={history.past.length > 0}
        canRedo={history.future.length > 0}
        canDownload={scene.length > 0}
        expanded={fullscreen.active}
        menuContainer={
          fullscreen.active ? (fullscreen.ref.current ?? undefined) : undefined
        }
        fullscreenButton={fullscreen.button}
        onFullscreen={fullscreen.toggle}
        onUndo={() => dispatch({ type: "undo" })}
        onRedo={() => dispatch({ type: "redo" })}
        onLoad={load}
        onDownload={download}
      />
      {downloadError && (
        <p
          role="alert"
          className="shrink-0 border-b px-4 py-2 text-sm text-destructive"
        >
          {m.downloadError}
        </p>
      )}
      <div className="shrink-0 border-b px-3 py-3 sm:px-4">
        <p className="mb-2 text-sm font-medium">{m.components}</p>
        <div
          role="group"
          aria-label={m.components}
          className={cn(
            "grid grid-cols-3 gap-1.5 min-[390px]:grid-cols-4 md:grid-cols-7",
            fullscreen.active && "sm:grid-cols-7"
          )}
        >
          {kinds.map((kind) => (
            <Button
              key={kind}
              type="button"
              variant="outline"
              className={cn(
                "h-auto min-h-12 min-w-0 flex-col gap-1 px-1.5 py-1.5 text-center text-xs leading-tight break-words whitespace-normal",
                fullscreen.active
                  ? "lg:flex-row lg:gap-1.5 lg:text-start"
                  : "sm:flex-row sm:gap-1.5 sm:text-start"
              )}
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
      <div
        className={cn(
          "grid",
          fullscreen.active
            ? "flex-1 sm:min-h-0 sm:grid-cols-[minmax(0,1fr)_14rem] sm:grid-rows-[minmax(0,1fr)]"
            : "lg:grid-cols-[minmax(0,1fr)_15rem]"
        )}
      >
        <div
          className={cn(
            "min-w-0",
            fullscreen.active && "flex min-h-0 flex-col"
          )}
        >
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
          <div
            className={cn(
              "relative",
              fullscreen.active &&
                "sm:min-h-32 sm:flex-1 sm:[&>svg]:absolute sm:[&>svg]:inset-0 sm:[&>svg]:size-full"
            )}
          >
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
          expanded={fullscreen.active}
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
