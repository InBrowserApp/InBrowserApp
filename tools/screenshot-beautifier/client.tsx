import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { PasteImageButton } from "@workspace/ui/components/tool/paste-image-button"
import { CopyImageButton } from "@workspace/ui/components/tool/copy-image-button"
import { Download, ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  canvasBlob,
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import {
  defaults,
  fits,
  draw,
  size,
  gradients,
  backgrounds,
} from "./core/render"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = LoadedImageSource & { name: string; id: number }
export default function ScreenshotBeautifier({
  messages: m,
}: {
  messages: Messages
}) {
  const sequence = useRef(0)
  const [image, setImage] = useState<Photo | null>(null)
  const [status, setStatus] = useState<"loading" | "failed" | "limit" | null>(
    null
  )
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
        const response = await fetch(
          new URL("./assets/example.png", import.meta.url)
        )
        input = new File([await response.blob()], "example.png", {
          type: "image/png",
        })
      }
      const photo = await loadStillPhotoSource(input, undefined, fits)
      if (id !== sequence.current || !fits(photo)) {
        photo.cleanup?.()
        if (id === sequence.current) setStatus("failed")
        return
      }
      setImage({ ...photo, id, name: input.name })
      setStatus(null)
    } catch {
      if (id === sequence.current) setStatus("failed")
    }
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <div
        className={
          image
            ? "grid min-w-0 items-center gap-3 sm:grid-cols-[minmax(0,1fr)_auto]"
            : "grid gap-3"
        }
      >
        <FileDropPicker
          name={image?.name ?? ""}
          compactName
          labels={m}
          icon={ImageIcon}
          accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
          formats="PNG · JPEG · WebP · ≤ 64 MiB"
          onFile={open}
        />
        <div
          className={
            actions + " justify-center sm:max-w-sm sm:justify-self-center"
          }
        >
          <PasteImageButton
            label={m.paste}
            fallback={m.pasteError}
            onImage={open}
          />
          {!image && (
            <Button variant="outline" onClick={() => open()}>
              {m.example}
            </Button>
          )}
        </div>
      </div>
      {status && (
        <p
          role={status !== "loading" ? "alert" : "status"}
          className={
            status !== "loading" ? "text-sm text-destructive" : "text-sm"
          }
        >
          {m[status]}
        </p>
      )}
      {image && <Editor key={image.id} photo={image} m={m} />}
    </div>
  )
}
const actions =
  "flex flex-wrap items-center gap-2 [&_button]:min-h-11 [&_button]:h-auto [&_button]:max-w-full [&_button]:whitespace-normal"
const grid =
  "bg-[conic-gradient(var(--color-border)_25%,transparent_0_50%,var(--color-border)_0_75%,transparent_0)] bg-size-[16px_16px]"
function Editor({ photo, m }: { photo: Photo; m: Messages }) {
  const preview = useRef<HTMLCanvasElement>(null)
  const [settings, set] = useState(() => defaults(photo))
  const [failed, setFailed] = useState(false)
  const [state, setState] = useState<"saving" | "saveError">()
  const { width, height } = size(photo, settings.padding)
  useLayoutEffect(() => {
    try {
      draw(preview.current!, photo, settings, true)
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [photo, settings])
  function edit(change: Partial<typeof settings>) {
    set({ ...settings, ...change })
    setState(undefined)
  }
  async function png() {
    const canvas = document.createElement("canvas")
    try {
      draw(canvas, photo, settings)
      const blob = await canvasBlob(canvas, "image/png", 1)
      if (!blob) throw Error("PNG unavailable")
      return blob
    } finally {
      canvas.width = canvas.height = 0
    }
  }
  async function save() {
    setState("saving")
    try {
      const blob = await png()
      if (preview.current)
        downloadBlob(
          blob,
          fitDownloadName(
            photo.name.replace(/\.[^.]+$/, "") || "screenshot",
            "-styled.png".length
          ) + "-styled.png"
        )
      setState(undefined)
    } catch {
      setState("saveError")
    }
  }
  const short = Math.min(photo.width, photo.height)
  const max = {
    padding: settings.maxPadding,
    radius: Math.min(200, Math.floor(short / 2)),
    shadow: 100,
  }
  const error = failed || state === "saveError" ? m.saveError : null
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(18rem,34%)]">
      <div className="grid min-w-0 gap-3">
        <div className="flex min-h-32 flex-col items-center justify-center gap-2 rounded-lg border bg-muted/40 p-3">
          <canvas
            ref={preview}
            role="img"
            aria-label={m.preview}
            hidden={failed}
            style={{ "--ratio": width / height } as React.CSSProperties}
            className={
              grid +
              " h-auto max-h-[36svh] w-full max-w-[calc(36svh*var(--ratio))] md:max-h-[32rem] md:max-w-[calc(32rem*var(--ratio))]"
            }
          />
          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
        </div>
        {!failed && (
          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <span>{m.result}</span>
            <bdi dir="ltr" className="tabular-nums">
              {width} × {height} px
            </bdi>
          </div>
        )}
      </div>
      <fieldset
        disabled={state === "saving"}
        className="grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.background}</h2>
          <Button
            variant="ghost"
            size="sm"
            className="min-h-10"
            onClick={() => edit(defaults(photo))}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {backgrounds.map((b) => (
            <button
              type="button"
              key={b}
              title={m[b]}
              aria-label={m[b]}
              aria-pressed={b === settings.background}
              className={
                "h-11 rounded-lg border focus-visible:outline-2 focus-visible:outline-offset-4 aria-pressed:ring-2 aria-pressed:ring-foreground aria-pressed:ring-offset-2 aria-pressed:ring-offset-card " +
                (b === "transparent" ? grid : "")
              }
              style={{
                background:
                  b === "solid"
                    ? settings.color
                    : b === "transparent"
                      ? undefined
                      : "linear-gradient(135deg," +
                        gradients[b].join(",") +
                        ")",
              }}
              onClick={() => edit({ background: b })}
            />
          ))}
        </div>
        {settings.background === "solid" && (
          <label className="flex items-center justify-between gap-2 text-sm">
            {m.solid}
            <input
              type="color"
              className="h-11 w-24 cursor-pointer"
              value={settings.color}
              onChange={(e) => edit({ color: e.target.value })}
            />
          </label>
        )}
        {(["padding", "radius", "shadow"] as const).map((k) => (
          <label key={k} className="grid gap-1 text-sm font-medium">
            <span className="flex justify-between gap-2">
              {m[k]}
              <bdi aria-hidden="true" dir="ltr" className="tabular-nums">
                {settings[k]}
                {k === "shadow" ? "%" : " px"}
              </bdi>
            </span>
            <input
              aria-label={m[k]}
              aria-valuetext={settings[k] + (k === "shadow" ? "%" : " px")}
              type="range"
              min={0}
              max={max[k]}
              disabled={!max[k] || (k === "shadow" && !settings.padding)}
              value={settings[k]}
              className="h-7 w-full min-w-0 accent-primary"
              onChange={(e) => edit({ [k]: Number(e.target.value) })}
            />
          </label>
        ))}
        <div className={actions}>
          <Button disabled={failed} onClick={save}>
            <Download />
            {state === "saving" ? m.saving : m.download}
          </Button>
          <CopyImageButton
            key={JSON.stringify(settings)}
            image={!failed ? png : null}
            messages={m}
          />
        </div>
      </fieldset>
    </div>
  )
}
