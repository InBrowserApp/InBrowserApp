import { useEffect, useRef, useState } from "react"
import { DocumentWorkspace } from "@workspace/ui/components/tool/document-workspace"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/ui/popover"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Cpu, Layers, Scan, Upload, ZoomIn, ZoomOut } from "@workspace/ui/icons"
import type { openScene } from "./scene"
import type English from "./messages/en.json"

type Scene = Exclude<Awaited<ReturnType<typeof openScene>>, "webgl">
type Status = Scene | "invalid" | "webgl" | null

export default function KicadViewer({
  messages: m,
  language,
}: {
  messages: typeof English
  language: string
}) {
  const [input, setInput] = useState<{ file: File; key: number } | null>(null)
  const [status, setStatus] = useState<Status>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const drag = useRef<{ x: number; y: number }>(null)
  const request = useRef(0)
  const scene = typeof status === "object" ? status : null
  const error = typeof status === "string" ? status : null

  function open(file: File | null) {
    const key = ++request.current
    drag.current = null
    setStatus(null)
    setInput(file ? { file, key } : null)
  }

  async function openExample(kind: "board" | "schematic") {
    const key = ++request.current
    try {
      const isBoard = kind === "board"
      const { default: url } = await (isBoard
        ? import("./assets/signal-light.kicad_pcb?url")
        : import("./assets/signal-light.kicad_sch?url"))
      const response = await fetch(url)
      if (!response.ok) throw new Error("Could not open example")
      const blob = await response.blob()
      const suffix = isBoard ? "pcb" : "sch"
      if (request.current === key) {
        open(new File([blob], `signal-light.kicad_${suffix}`))
      }
    } catch {
      if (request.current === key) setStatus("invalid")
    }
  }

  useEffect(() => {
    const target = canvas.current
    if (!input || !target) return
    const controller = new AbortController()

    async function load(file: File, target: HTMLCanvasElement, key: number) {
      try {
        const { openScene } = await import("./scene")
        const next = await openScene(target, file, controller.signal)
        if (!controller.signal.aborted && request.current === key)
          setStatus(next)
      } catch {
        if (!controller.signal.aborted && request.current === key)
          setStatus("invalid")
      }
    }

    void load(input.file, target, input.key)
    return () => controller.abort()
  }, [input])

  useEffect(() => {
    const target = canvas.current
    if (!scene || !target) return
    const observer = new ResizeObserver(() => {
      observer.disconnect()
      scene.fit()
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [scene])

  return (
    <DocumentWorkspace
      tool="kicad-viewer"
      file={input?.file ?? null}
      onFile={open}
      accept=".kicad_pcb,.kicad_sch"
      active={Boolean(input && !error)}
      lang={language}
      messages={m}
      minHeight={380}
      renderEmpty={(chooseFile) => (
        <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
          <Cpu className="size-8 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">{m.dropHint}</p>
          <div className="mt-1 flex flex-wrap justify-center gap-2">
            <Button data-file-open className="min-h-11" onClick={chooseFile}>
              <Upload data-icon="inline-start" aria-hidden="true" />
              {m.open}
            </Button>
            <Button
              variant="outline"
              className="min-h-11"
              onClick={() => void openExample("board")}
            >
              {m.boardExample}
            </Button>
            <Button
              variant="outline"
              className="min-h-11"
              onClick={() => void openExample("schematic")}
            >
              {m.schematicExample}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">{m.privacy}</p>
        </div>
      )}
    >
      {error && (
        <p role="alert" className="p-4 text-sm text-destructive">
          {m[error]}
        </p>
      )}
      {input && !error && (
        <>
          {scene && <Controls scene={scene} messages={m} />}
          <div className="relative min-h-72 flex-1">
            {!scene && (
              <p
                role="status"
                className="absolute inset-0 z-10 flex items-center justify-center gap-2 bg-background text-sm text-muted-foreground"
              >
                <Spinner aria-hidden="true" />
                {m.loading}
              </p>
            )}
            <canvas
              key={input.key}
              ref={canvas}
              role="img"
              aria-label={scene ? m[scene.kind] : undefined}
              aria-hidden={!scene}
              tabIndex={scene ? 0 : undefined}
              className="absolute inset-0 block size-full cursor-grab touch-none outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-ring active:cursor-grabbing"
              onPointerDown={(event) => {
                if (
                  !scene ||
                  event.pointerType !== "mouse" ||
                  event.button !== 0
                )
                  return
                drag.current = { x: event.clientX, y: event.clientY }
                event.currentTarget.setPointerCapture(event.pointerId)
              }}
              onPointerMove={(event) => {
                if (!scene || !drag.current || event.pointerType !== "mouse")
                  return
                scene.pan(
                  drag.current.x - event.clientX,
                  drag.current.y - event.clientY
                )
                drag.current = { x: event.clientX, y: event.clientY }
              }}
              onLostPointerCapture={() => {
                drag.current = null
              }}
              onKeyDown={(event) => {
                if (!scene) return
                const offset = {
                  ArrowLeft: [-48, 0],
                  ArrowRight: [48, 0],
                  ArrowUp: [0, -48],
                  ArrowDown: [0, 48],
                }[event.key]
                if (!offset) return
                event.preventDefault()
                scene.pan(offset[0]!, offset[1]!)
              }}
            />
          </div>
        </>
      )}
    </DocumentWorkspace>
  )
}

function Controls({
  scene,
  messages: m,
}: {
  scene: Scene
  messages: typeof English
}) {
  const [visibility, setVisibility] = useState(() =>
    Object.fromEntries(scene.layers.map((layer) => [layer.name, layer.visible]))
  )
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-1 border-b px-3 py-1">
      <span className="me-auto pe-2 text-sm text-muted-foreground">
        {m[scene.kind]}
      </span>
      {scene.layers.length > 0 && (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" className="min-h-11">
              <Layers data-icon="inline-start" aria-hidden="true" />
              {m.layers}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            portal={false}
            aria-label={m.layers}
            className="max-h-72 w-56 overflow-y-auto p-1"
          >
            {scene.layers.map((layer) => (
              <label
                key={layer.name}
                className="flex min-h-10 items-center gap-3 rounded px-2 text-sm hover:bg-accent"
              >
                <input
                  type="checkbox"
                  checked={visibility[layer.name] === true}
                  className="size-4 shrink-0 accent-primary"
                  onChange={(event) => {
                    const checked = event.currentTarget.checked
                    layer.setVisible(checked)
                    setVisibility((current) => ({
                      ...current,
                      [layer.name]: checked,
                    }))
                  }}
                />
                <span
                  className="size-3 shrink-0 rounded"
                  style={{ backgroundColor: layer.color }}
                  aria-hidden="true"
                />
                <bdi className="min-w-0 wrap-break-word">{layer.label}</bdi>
              </label>
            ))}
          </PopoverContent>
        </Popover>
      )}
      <Button
        size="icon"
        variant="ghost"
        aria-label={m.zoomOut}
        title={m.zoomOut}
        onClick={() => scene.zoom(0.8)}
      >
        <ZoomOut aria-hidden="true" />
      </Button>
      <Button
        size="icon"
        variant="ghost"
        aria-label={m.zoomIn}
        title={m.zoomIn}
        onClick={() => scene.zoom(1.25)}
      >
        <ZoomIn aria-hidden="true" />
      </Button>
      <Button
        size="icon"
        variant="ghost"
        aria-label={m.fit}
        title={m.fit}
        onClick={scene.fit}
      >
        <Scan aria-hidden="true" />
      </Button>
    </div>
  )
}
