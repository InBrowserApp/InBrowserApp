import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download, ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  canvasBlob,
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { defaults, fits, layout, maxCells, hex, type Mode } from "./core/grid"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = LoadedImageSource & { name: string; id: number }
export default function AddGridToImage({
  messages: m,
}: {
  messages: Messages
}) {
  const sequence = useRef(0)
  const [image, setImage] = useState<Photo | null>(null)
  const [status, setStatus] = useState<
    "loading" | "limit" | "small" | "failed" | null
  >(null)
  useEffect(
    () => () => {
      sequence.current++
    },
    []
  )
  useEffect(() => image?.cleanup, [image])
  async function open(file?: File) {
    const id = ++sequence.current
    if (file && file.size > 64 * 1024 ** 2) {
      setStatus("limit")
      return
    }
    setStatus("loading")
    try {
      let input = file
      if (!input) {
        // NASA/JPL-Caltech/ESA/CXC/STScI, https://images.nasa.gov/details/PIA12348
        const response = await fetch(
          new URL("./assets/sample.jpg", import.meta.url)
        )
        input = new File([await response.blob()], "sample.jpg", {
          type: "image/jpeg",
        })
      }
      if (id !== sequence.current) return
      const photo = await loadStillPhotoSource(input, undefined, fits)
      const small = Math.min(photo.width, photo.height) < 4
      if (id !== sequence.current || !fits(photo) || small) {
        photo.cleanup?.()
        if (id === sequence.current) setStatus(small ? "small" : "failed")
        return
      }
      setImage({ ...photo, id, name: file?.name ?? m.sampleName })
      setStatus(null)
    } catch {
      if (id === sequence.current) setStatus("failed")
    }
  }
  const loading = status === "loading"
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
          role={!loading ? "alert" : "status"}
          className={!loading ? "text-sm text-destructive" : "text-sm"}
        >
          {m[status]}
        </p>
      )}
      {image && <Editor key={image.id} photo={image} m={m} loading={loading} />}
    </div>
  )
}
type EditorProps = { photo: Photo; m: Messages; loading: boolean }
function Editor({ photo, m, loading }: EditorProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [settings, set] = useState(() => defaults(photo))
  const [failed, setFailed] = useState(false)
  const [state, setState] = useState<"saving" | "saveError" | null>(null)
  const result = useMemo(() => layout(photo, settings), [photo, settings])
  const color = hex(settings.color)
  const { width, height } = photo
  const allocated = useRef(false)
  useLayoutEffect(() => {
    try {
      const ctx = canvas.current!.getContext("2d")!
      if (!allocated.current) {
        ctx.fillStyle = "#000"
        ctx.fillRect(0, 0, 1, 1)
        if (ctx.getImageData(0, 0, 1, 1).data[3] !== 255)
          throw new Error("Canvas unavailable")
        allocated.current = true
      }
      ctx.clearRect(0, 0, width, height)
      if (!settings.transparent) ctx.drawImage(photo.image, 0, 0, width, height)
      if (color) {
        // Fill one path so intersections have exactly the same opacity as other pixels.
        ctx.beginPath()
        for (const x of result.x) ctx.rect(x, 0, result.thickness, height)
        for (const y of result.y) ctx.rect(0, y, width, result.thickness)
        ctx.fillStyle = color
        ctx.globalAlpha = settings.opacity / 100
        ctx.fill()
        ctx.globalAlpha = 1
      }
      setFailed(false)
    } catch {
      allocated.current = false
      setFailed(true)
    }
  }, [photo, result, color, width, height, settings])
  async function save() {
    setState("saving")
    try {
      const blob = await canvasBlob(canvas.current!, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      const suffix = settings.transparent ? "-grid-only.png" : "-grid.png"
      downloadBlob(
        blob,
        fitDownloadName(
          photo.name.replace(/\.[^.]+$/, "") || "image",
          suffix.length
        ) + suffix
      )
      setState(null)
    } catch {
      setState("saveError")
    }
  }
  function edit(change: Partial<typeof settings>) {
    set({ ...settings, ...change })
    setState(null)
  }
  function slider(
    key: "rows" | "columns" | "divisions" | "opacity" | "width",
    min: number,
    max: number,
    suffix = ""
  ) {
    const value = key === "width" ? result.thickness : settings[key]
    return (
      <label className="grid min-w-0 gap-1 text-sm font-medium">
        <span className="flex flex-wrap items-baseline justify-between gap-1">
          {m[key]}
          <bdi dir="ltr" className="tabular-nums">
            {value}
            {suffix}
          </bdi>
        </span>
        <input
          type="range"
          aria-label={m[key]}
          aria-valuetext={suffix ? value + suffix : undefined}
          className="h-7 w-full min-w-0 cursor-pointer accent-primary disabled:cursor-default disabled:opacity-50"
          min={min}
          max={max}
          disabled={min === max}
          value={value}
          onChange={(e) => edit({ [key]: e.currentTarget.valueAsNumber })}
        />
      </label>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(17rem,32%)]">
      <div className="grid min-w-0 content-start gap-3">
        <div
          role="status"
          className="flex flex-wrap justify-between gap-2 text-sm"
        >
          <span className="text-muted-foreground">
            {m.original}{" "}
            <bdi dir="ltr">
              {photo.width} × {photo.height} px
            </bdi>
          </span>
          <bdi dir="ltr" className="font-medium">
            {result.x.length + 1} × {result.y.length + 1}
          </bdi>
        </div>
        <div className="flex min-h-36 items-center justify-center rounded-lg border bg-muted/50 p-3">
          <canvas
            ref={canvas}
            hidden={failed}
            role="img"
            aria-label={m.preview}
            width={width}
            height={height}
            style={{ "--ratio": width / height } as React.CSSProperties}
            className="h-auto max-h-[36svh] min-h-px w-full max-w-[calc(36svh*var(--ratio))] min-w-px bg-[#888] bg-[conic-gradient(#777_25%,transparent_0_50%,#777_0_75%,transparent_0)] bg-size-[20px_20px] shadow-sm md:max-h-[32rem] md:max-w-[calc(32rem*var(--ratio))]"
          />
        </div>
      </div>
      <fieldset
        disabled={state === "saving"}
        className="grid min-w-0 gap-3 self-start rounded-xl border bg-card p-4 sm:p-5"
      >
        <label className="grid gap-1.5 text-sm font-medium">
          {m.mode}
          <select
            className="h-10 w-full min-w-0 rounded-md border bg-background px-2"
            value={settings.mode}
            onChange={(e) => edit({ mode: e.currentTarget.value as Mode })}
          >
            {(["square", "custom"] as const).map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        {settings.mode === "square" ? (
          slider("divisions", 2, maxCells(Math.max(width, height)))
        ) : (
          <div className="grid min-w-0 grid-cols-2 items-end gap-3">
            {slider("columns", 2, maxCells(width))}
            {slider("rows", 2, maxCells(height))}
          </div>
        )}
        {slider("width", 1, result.maxWidth, " px")}
        {slider("opacity", 1, 100, "%")}
        <div className="grid gap-1.5 text-sm font-medium">
          {m.color}
          <div className="flex gap-2">
            <input
              type="color"
              aria-label={m.color}
              className="h-10 w-12 shrink-0 cursor-pointer rounded-md border bg-background p-1"
              value={color ?? "#ffffff"}
              onChange={(e) =>
                edit({ color: e.currentTarget.value.toUpperCase() })
              }
            />
            <Input
              aria-label={m.hex}
              className="h-10 font-mono"
              dir="ltr"
              value={settings.color}
              aria-invalid={!color}
              onChange={(e) => edit({ color: e.currentTarget.value })}
            />
          </div>
        </div>
        <label className="flex min-h-9 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={settings.transparent}
            onChange={(e) => edit({ transparent: e.currentTarget.checked })}
          />
          {m.transparent}
        </label>
        {(!color || failed || state === "saveError") && (
          <p role="alert" className="text-sm text-destructive">
            {!color ? m.invalid : m.saveError}
          </p>
        )}
        <Button
          variant="outline"
          className="h-auto min-h-10 max-w-full whitespace-normal"
          onClick={() => edit(defaults(photo))}
        >
          <RotateCcw />
          {m.reset}
        </Button>
        <Button
          disabled={loading || !color || failed}
          className="h-auto min-h-11 max-w-full whitespace-normal"
          onClick={save}
        >
          <Download />
          {state === "saving" ? m.saving : m.download}
        </Button>
      </fieldset>
    </div>
  )
}
