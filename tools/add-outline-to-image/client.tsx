import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  canvasBlob,
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { distances, fits, maxWidth, paint } from "./core/outline"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = LoadedImageSource & { name: string; map: Uint16Array; id: number }

async function sample() {
  const image = new Image()
  image.src = new URL("./sample.svg", import.meta.url).href
  await image.decode()
  return { image, width: image.naturalWidth, height: image.naturalHeight }
}

export default function AddOutlineToImage({
  messages: m,
}: {
  messages: Messages
}) {
  const sequence = useRef(0)
  const [photo, setPhoto] = useState<Photo>()
  const [status, setStatus] = useState<{
    kind: "failed" | "empty" | "opaque" | "loading"
    name: string
  }>()
  useEffect(
    () => () => {
      sequence.current++
    },
    []
  )
  useEffect(() => photo?.cleanup, [photo])
  async function open(file?: File) {
    const id = ++sequence.current
    const name = file?.name ?? m.sampleName
    setStatus({ kind: "loading", name })
    let source: LoadedImageSource | undefined
    try {
      source = file
        ? await loadStillPhotoSource(file, ["PNG", "WEBP"], fits)
        : await sample()
      if (id !== sequence.current) return
      if (!fits(source)) throw new Error("Image too large")
      const canvas = document.createElement("canvas")
      canvas.width = source.width
      canvas.height = source.height
      const ctx = canvas.getContext("2d")!
      ctx.drawImage(source.image, 0, 0)
      const map = distances(ctx.getImageData(0, 0, source.width, source.height))
      if (typeof map === "string") {
        setStatus({ kind: map, name })
        return
      }
      setPhoto({ ...source, map, name, id })
      source = undefined
      setStatus(undefined)
    } catch {
      if (id === sequence.current) setStatus({ kind: "failed", name })
    } finally {
      source?.cleanup?.()
    }
  }
  return (
    <div
      data-tool="add-outline-to-image"
      className="grid min-w-0 gap-4 wrap-anywhere"
    >
      <FileDropPicker
        name={photo?.name ?? ""}
        compactName
        labels={m}
        icon={ImageIcon}
        accept="image/png,image/webp,.png,.webp"
        formats="PNG · WebP"
        onFile={open}
        example={{ label: m.example, onClick: () => open() }}
      />
      {status && (
        <p
          role={status.kind === "loading" ? "status" : "alert"}
          className={
            status.kind === "loading" ? "text-sm" : "text-sm text-destructive"
          }
        >
          {photo && (
            <>
              <bdi className="inline-block max-w-48 truncate align-bottom">
                {status.name}
              </bdi>
              {" · "}
            </>
          )}
          <span>{m[status.kind]}</span>
          {status.kind === "opaque" && (
            <>
              {" "}
              <a
                className="text-foreground underline underline-offset-4"
                href="../image-background-remover/"
              >
                {m.remove}
              </a>
            </>
          )}
        </p>
      )}
      {photo && <Editor key={photo.id} photo={photo} m={m} />}
    </div>
  )
}

function parseHex(text: string) {
  const hex = "#" + text.trim().replace(/^#/, "")
  return /^#[a-fA-F0-9]{6}$/.test(hex) ? hex : null
}

function Editor({ photo, m }: { photo: Photo; m: Messages }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const initial = Math.min(
    maxWidth,
    Math.max(1, Math.round(Math.min(photo.width, photo.height) * 0.03))
  )
  const [stroke, setStroke] = useState(initial)
  const [color, setText] = useState("#FFFFFF")
  const [previewColor, setPreviewColor] = useState("#FFFFFF")
  function setColor(value: string) {
    setText(value)
    const hex = parseHex(value)
    if (hex) setPreviewColor(hex)
  }
  const [failed, setFailed] = useState(false)
  const [status, setStatus] = useState<"saving" | "saveError">()
  const valid = parseHex(color) !== null
  const width = photo.width + 2 * stroke
  const height = photo.height + 2 * stroke
  const pending = useRef<(() => boolean) | null>(null)
  useLayoutEffect(() => {
    const target = canvas.current!
    function draw() {
      pending.current = null
      try {
        target.width = width
        target.height = height
        const ctx = target.getContext("2d")!
        const output = ctx.createImageData(width, height)
        paint(output, photo.map, stroke, previewColor)
        ctx.putImageData(output, 0, 0)
        ctx.drawImage(photo.image, stroke, stroke)
        setFailed(false)
        return true
      } catch {
        setFailed(true)
        return false
      }
    }
    // Coalesce rapid changes to large images. Save flushes the latest settings.
    if (target.width * target.height < 1_000_000) {
      draw()
      return
    }
    const timer = window.setTimeout(draw, 90)
    pending.current = () => {
      window.clearTimeout(timer)
      return draw()
    }
    return () => window.clearTimeout(timer)
  }, [photo, width, height, stroke, previewColor])
  async function save() {
    if (pending.current && !pending.current()) return
    setStatus("saving")
    try {
      const blob = await canvasBlob(canvas.current!, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      downloadBlob(
        blob,
        (photo.name.replace(/\.[^.]+$/, "") || "image") + "-outline.png"
      )
      setStatus(undefined)
    } catch {
      setStatus("saveError")
    }
  }
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(17rem,32%)]">
      <div className="grid min-w-0 gap-3">
        <div
          role="status"
          className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
        >
          <span className="text-muted-foreground">
            {m.original}{" "}
            <bdi dir="ltr">
              {photo.width} × {photo.height} px
            </bdi>
          </span>
          <span className="font-medium">
            {m.result}{" "}
            <bdi dir="ltr">
              {width} × {height} px
            </bdi>
          </span>
        </div>
        <div className="flex min-h-36 items-center justify-center rounded-xl border bg-muted/50 p-3">
          <canvas
            role="img"
            aria-label={m.preview}
            style={
              {
                visibility: failed ? "hidden" : "visible",
                "--ratio": width / height,
              } as React.CSSProperties
            }
            ref={canvas}
            className="h-auto max-h-[36svh] min-h-px w-full max-w-[calc(36svh*var(--ratio))] min-w-px bg-neutral-300 bg-[conic-gradient(#aaa_25%,transparent_0_50%,#aaa_0_75%,transparent_0)] bg-size-[24px_24px] shadow-sm md:max-h-[30rem] md:max-w-[calc(30rem*var(--ratio))] dark:bg-neutral-700 dark:bg-[conic-gradient(#555_25%,transparent_0_50%,#555_0_75%,transparent_0)]"
          />
        </div>
      </div>
      <fieldset
        disabled={status === "saving"}
        className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-sm font-medium sm:p-5"
      >
        <label className="grid gap-1">
          <span className="flex justify-between gap-2">
            {m.width}
            <bdi aria-hidden="true" className="tabular-nums">
              {stroke}
            </bdi>
          </span>
          <input
            type="range"
            className="h-8 w-full min-w-0 cursor-pointer accent-primary"
            min={1}
            max={maxWidth}
            value={stroke}
            onChange={(e) => setStroke(e.target.valueAsNumber)}
          />
        </label>
        <div className="grid gap-2">
          {m.color}
          <div className="flex gap-2">
            <input
              aria-label={m.color}
              type="color"
              className="h-11 w-12 shrink-0 cursor-pointer rounded-md border bg-background p-1"
              value={previewColor}
              onChange={(e) => setColor(e.target.value.toUpperCase())}
            />
            <Input
              aria-label={m.hex}
              className="h-11 min-w-0 font-mono md:text-base"
              aria-invalid={!valid}
              dir="ltr"
              autoComplete="off"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
          </div>
          {!valid && (
            <p role="alert" className="text-destructive">
              {m.invalid}
            </p>
          )}
        </div>
        <Button
          className="h-auto min-h-11 whitespace-normal"
          disabled={!valid || failed}
          onClick={save}
        >
          <Download />
          {status === "saving" ? m.saving : m.download}
        </Button>
        <Button
          className="h-auto min-h-10 whitespace-normal"
          variant="outline"
          onClick={() => {
            setStroke(initial)
            setColor("#FFFFFF")
            setStatus(undefined)
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
        {(failed || status === "saveError") && (
          <p role="alert" className="text-destructive">
            {m.saveError}
          </p>
        )}
      </fieldset>
    </div>
  )
}
