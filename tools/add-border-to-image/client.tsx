import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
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
import {
  defaults,
  fits,
  layout,
  fieldsByMode,
  isPixels,
  hex,
  type Mode,
} from "./core/edge"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = LoadedImageSource & { name: string; id: number }
export default function AddBorderToImage({
  messages: m,
}: {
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
  useEffect(() => image?.cleanup, [image])
  async function open(file?: File) {
    const id = ++sequence.current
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
      const photo = await loadStillPhotoSource(input, undefined, fits)
      if (id !== sequence.current || !fits(photo)) {
        photo.cleanup?.()
        if (id === sequence.current) setStatus("failed")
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
      {image && <Editor key={image.id} photo={image} m={m} />}
    </div>
  )
}
function Editor({ photo, m }: { photo: Photo; m: Messages }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [settings, set] = useState(() => defaults(photo))
  const [failed, setFailed] = useState(false)
  const [state, setState] = useState<"saving" | "saveError" | null>(null)
  const result = useMemo(() => layout(photo, settings), [photo, settings])
  const valid = typeof result !== "string"
  const { width, height } = valid ? result : photo
  const allocated = useRef("")
  useLayoutEffect(() => {
    try {
      const ctx = canvas.current!.getContext("2d")!
      const size = width + "x" + height
      if (allocated.current !== size) {
        ctx.fillStyle = "#000"
        ctx.fillRect(0, 0, 1, 1)
        if (ctx.getImageData(0, 0, 1, 1).data[3] !== 255)
          throw new Error("Canvas unavailable")
        allocated.current = size
      }
      if (valid && result.fill) {
        ctx.fillStyle = result.fill
        ctx.fillRect(0, 0, width, height)
        ctx.clearRect(result.x, result.y, photo.width, photo.height)
      } else ctx.clearRect(0, 0, width, height)
      ctx.drawImage(
        photo.image,
        valid ? result.x : 0,
        valid ? result.y : 0,
        photo.width,
        photo.height
      )
      setFailed(false)
    } catch {
      allocated.current = ""
      setFailed(true)
    }
  }, [photo, result, valid, width, height])
  async function save() {
    setState("saving")
    try {
      const blob = await canvasBlob(canvas.current!, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      if (canvas.current)
        downloadBlob(
          blob,
          (photo.name.replace(/\.[^.]+$/, "") || "image") + "-border.png"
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
  const fields = fieldsByMode[settings.mode]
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
          {valid && !failed && (
            <span className="font-medium">
              {m.result}{" "}
              <bdi dir="ltr">
                {width} × {height} px
              </bdi>
            </span>
          )}
        </div>
        <div className="flex min-h-36 items-center justify-center rounded-lg border bg-muted/50 p-3">
          <canvas
            ref={canvas}
            hidden={failed}
            role="img"
            aria-label={valid ? m.preview : m.original}
            width={width}
            height={height}
            style={{ "--ratio": width / height } as React.CSSProperties}
            className="h-auto max-h-[36svh] min-h-px w-full max-w-[calc(36svh*var(--ratio))] min-w-px bg-muted bg-[conic-gradient(var(--color-border)_25%,transparent_0_50%,var(--color-border)_0_75%,transparent_0)] bg-size-[20px_20px] shadow-sm md:max-h-[32rem] md:max-w-[calc(32rem*var(--ratio))]"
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
            {(["uniform", "custom", "square"] as const).map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </label>
        {fields.length > 0 && (
          <div
            className={
              fields.length > 1 ? "grid grid-cols-2 items-end gap-3" : ""
            }
          >
            {fields.map((k) => (
              <label
                key={k}
                className="grid min-w-0 gap-1.5 text-sm font-medium"
              >
                {m[k]}
                <Input
                  dir="ltr"
                  inputMode="numeric"
                  value={settings[k]}
                  aria-invalid={!isPixels(settings[k])}
                  onChange={(e) => edit({ [k]: e.currentTarget.value })}
                />
              </label>
            ))}
          </div>
        )}
        {!settings.transparent && (
          <div className="grid gap-1.5 text-sm font-medium">
            {m.color}
            <div className="flex gap-2">
              <input
                type="color"
                aria-label={m.color}
                className="h-10 w-12 shrink-0 cursor-pointer rounded-md border bg-background p-1"
                value={hex(settings.color) ?? "#ffffff"}
                onChange={(e) =>
                  edit({ color: e.currentTarget.value.toUpperCase() })
                }
              />
              <Input
                aria-label={m.hex}
                className="h-10 font-mono"
                dir="ltr"
                value={settings.color}
                aria-invalid={result === "invalid"}
                onChange={(e) => edit({ color: e.currentTarget.value })}
              />
            </div>
          </div>
        )}
        <label className="flex min-h-9 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 shrink-0 accent-primary"
            checked={settings.transparent}
            onChange={(e) => edit({ transparent: e.currentTarget.checked })}
          />
          {m.transparent}
        </label>
        {(!valid || failed || state === "saveError") && (
          <p role="alert" className="text-sm text-destructive">
            {!valid ? m[result] : m.saveError}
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
          disabled={!valid || failed}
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
