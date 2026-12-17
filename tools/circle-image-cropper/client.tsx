import { useId, useRef, useState, useEffect } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { openImage, exportPng, crop, paint, type Crop } from "./core/crop"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = Awaited<ReturnType<typeof openImage>> & {
  name: string
  id: number
}

export default function CircleImageCropper({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const sequence = useRef(0)
  const [image, setImage] = useState<Photo | null>(null)
  const [status, setStatus] = useState<"loading" | "failed" | null>(null)
  useEffect(
    () => () => {
      sequence.current++
    },
    []
  )
  useEffect(() => () => image?.source.cleanup?.(), [image])
  async function open(file?: File) {
    const id = ++sequence.current
    setStatus("loading")
    try {
      const photo = await openImage(file)
      if (id !== sequence.current) {
        photo.source.cleanup?.()
        return
      }
      setImage({ ...photo, id, name: file?.name ?? m.sampleName })
      setStatus(null)
    } catch {
      if (id === sequence.current) setStatus("failed")
    }
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <FileDropPicker
        name={image?.name ?? ""}
        compactName
        labels={m}
        icon={ImageIcon}
        accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
        formats="PNG · JPEG · WebP"
        onFile={open}
        example={{ label: m.example, onClick: () => open() }}
      />
      {status && (
        <p
          role={status === "failed" ? "alert" : "status"}
          className={
            status === "failed" ? "text-sm text-destructive" : "text-sm"
          }
        >
          {m[status]}
        </p>
      )}
      {image && <Editor key={image.id} image={image} lang={lang} m={m} />}
    </div>
  )
}

function Editor({
  image,
  lang,
  m,
}: {
  image: Photo
  lang: string
  m: Messages
}) {
  const { source } = image
  const hint = useId()
  const canvas = useRef<HTMLCanvasElement>(null)
  const drag = useRef<{
    pointerId: number
    x: number
    y: number
    area: Crop
  } | null>(null)
  const [area, setArea] = useState(() => crop(source))
  const [status, setStatus] = useState<
    "saving" | "saveError" | "failed" | null
  >(null)
  const saving = status === "saving"
  const size = area.size.toLocaleString(lang, { useGrouping: false })
  const zoom = (area.zoom / 100).toLocaleString(lang, {
    style: "percent",
    maximumFractionDigits: 0,
  })
  useEffect(() => {
    try {
      paint(canvas.current!, source, area, Math.min(900, area.size))
    } catch {
      setStatus("failed")
    }
  }, [source, area])
  if (status === "failed")
    return (
      <p role="alert" className="text-sm text-destructive">
        {m.failed}
      </p>
    )
  function move(start: Crop, dx: number, dy: number) {
    setArea(
      crop(
        source,
        start.zoom,
        start.x + start.size / 2 - dx,
        start.y + start.size / 2 - dy
      )
    )
  }
  async function save() {
    setStatus("saving")
    try {
      const blob = await exportPng(source, area)
      if (canvas.current) downloadBlob(blob, image.filename + "-circle.png")
      setStatus(null)
    } catch {
      setStatus("saveError")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <canvas
        ref={canvas}
        width={480}
        height={480}
        tabIndex={0}
        role="img"
        aria-label={m.preview}
        aria-describedby={hint}
        className="mx-auto aspect-square w-full max-w-[28rem] cursor-grab touch-none rounded-lg bg-muted bg-[conic-gradient(var(--color-border)_25%,transparent_0_50%,var(--color-border)_0_75%,transparent_0)] bg-size-[20px_20px] outline-1 outline-border focus-visible:outline-2 focus-visible:outline-ring active:cursor-grabbing"
        onPointerDown={(e) => {
          if (saving || !e.isPrimary || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = {
            pointerId: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            area,
          }
        }}
        onLostPointerCapture={(e) => {
          if (drag.current?.pointerId === e.pointerId) drag.current = null
        }}
        onPointerMove={(e) => {
          const start = drag.current
          if (saving || !start || start.pointerId !== e.pointerId) return
          const scale =
            start.area.size / e.currentTarget.getBoundingClientRect().width
          move(
            start.area,
            (e.clientX - start.x) * scale,
            (e.clientY - start.y) * scale
          )
        }}
        onKeyDown={(e) => {
          if (saving || e.ctrlKey || e.altKey || e.metaKey) return
          const step = e.shiftKey ? 10 : 1
          const delta: Record<string, [number, number]> = {
            ArrowLeft: [-step, 0],
            ArrowRight: [step, 0],
            ArrowUp: [0, -step],
            ArrowDown: [0, step],
          }
          const offset = delta[e.key]
          if (offset) {
            e.preventDefault()
            move(area, ...offset)
          }
        }}
      />
      <div className="grid min-w-0 gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <p id={hint} className="text-sm text-muted-foreground">
          {m.move}
        </p>
        <label className="grid gap-1 text-sm font-medium">
          <span className="flex flex-wrap justify-between gap-2">
            {m.zoom}
            <span aria-hidden="true" dir="ltr">
              {zoom}
            </span>
          </span>
          <input
            type="range"
            className="h-9 w-full min-w-0 cursor-pointer accent-primary"
            min="100"
            max="800"
            value={area.zoom}
            disabled={saving}
            aria-valuetext={zoom}
            onChange={(e) =>
              setArea(
                crop(
                  source,
                  e.currentTarget.valueAsNumber,
                  area.x + area.size / 2,
                  area.y + area.size / 2
                )
              )
            }
          />
        </label>
        <p className="flex flex-wrap justify-between gap-2 text-sm">
          {m.size}
          <span className="font-medium tabular-nums" dir="ltr">
            {size} × {size} px
          </span>
        </p>
        <div className="grid min-w-0 gap-2 [&_button]:h-auto [&_button]:min-h-11 [&_button]:whitespace-normal">
          <Button disabled={saving} onClick={save}>
            <Download />
            {saving ? m.saving : m.download}
          </Button>
          <Button
            disabled={saving}
            variant="outline"
            onClick={() => setArea(crop(source))}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        {status === "saveError" && (
          <p role="alert" className="text-sm text-destructive">
            {m.saveError}
          </p>
        )}
      </div>
    </div>
  )
}
