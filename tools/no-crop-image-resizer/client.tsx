import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  canvasBlob,
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { defaults, fits, makeBackdrop, formats, placement } from "./core/frame"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = LoadedImageSource & { name: string; id: number }
export default function NoCropImageResizer({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const sequence = useRef(0)
  const [image, setImage] = useState<Photo | null>(null)
  const [status, setStatus] = useState<"loading" | "limit" | "failed" | null>(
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
        // NPS / Alessandra Puig-Santana, public domain.
        // https://commons.wikimedia.org/wiki/File:Sunsets_in_Joshua_Tree_(49867901701).jpg
        const response = await fetch(
          new URL("./assets/sample.jpg", import.meta.url)
        )
        input = new File([await response.blob()], "sample.jpg", {
          type: "image/jpeg",
        })
      }
      if (id !== sequence.current) return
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
      {image && (
        <Editor
          lang={lang}
          key={image.id}
          photo={image}
          m={m}
          loading={loading}
        />
      )}
    </div>
  )
}
function Editor({
  photo,
  m,
  lang,
  loading,
}: {
  photo: Photo
  m: Messages
  lang: string
  loading: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [settings, setSettings] = useState(defaults)
  const [failed, setFailed] = useState(false)
  const [state, setState] = useState<"saving" | "saveError" | null>(null)
  const saving = state === "saving"
  const frame = formats[settings.format]!
  const { width, height } = frame
  const cache = useRef<ReturnType<typeof makeBackdrop>>(undefined)
  const percent = new Intl.NumberFormat(lang, { style: "percent" })
  const foreground = useMemo(
    () => placement(photo, frame, settings.size),
    [photo, frame, settings.size]
  )
  const same = foreground.width === width && foreground.height === height
  useLayoutEffect(() => {
    try {
      const ctx = canvas.current!.getContext("2d")!
      if (
        cache.current?.frame !== frame ||
        cache.current.blur !== settings.blur
      )
        cache.current = makeBackdrop(photo, frame, settings.blur)
      ctx.imageSmoothingQuality = "high"
      ctx.drawImage(cache.current.backdrop, 0, 0, width, height)
      ctx.drawImage(
        photo.image,
        foreground.x,
        foreground.y,
        foreground.width,
        foreground.height
      )
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [photo, settings, foreground, frame, width, height])
  function edit(change: Partial<typeof settings>) {
    setSettings({ ...settings, ...change })
    setState(null)
  }
  async function save() {
    setState("saving")
    try {
      const blob = await canvasBlob(canvas.current!, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      const stem = photo.name.replace(/\.[^.]+$/, "") || "image"
      downloadBlob(
        blob,
        fitDownloadName(stem + "-" + width + "x" + height + ".png")
      )
      setState(null)
    } catch {
      setState("saveError")
    }
  }
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(17rem,32%)]">
      <div className="grid min-w-0 content-start gap-3">
        <div className="flex min-h-36 items-center justify-center overflow-hidden rounded-xl border bg-muted/40">
          <canvas
            ref={canvas}
            width={width}
            height={height}
            role="img"
            aria-label={m.preview}
            className="block h-auto max-h-[36svh] max-w-full md:max-h-[30rem]"
          />
        </div>
        <p className="text-sm text-muted-foreground">
          {m.original}{" "}
          <bdi dir="ltr">
            {photo.width} × {photo.height} px
          </bdi>
        </p>
        {failed && (
          <p role="alert" className="text-sm text-destructive">
            {m.previewError}
          </p>
        )}
      </div>
      <fieldset
        disabled={saving || loading}
        className="grid min-w-0 gap-3 self-start rounded-xl border bg-card p-4"
      >
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.format}
          <select
            dir="ltr"
            className="h-11 min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal tabular-nums dark:scheme-dark"
            value={settings.format}
            onChange={(e) => edit({ format: Number(e.target.value) })}
          >
            {formats.map(({ ratio, width, height }, i) => (
              <option key={ratio} value={i}>
                {ratio} · {width} × {height} px
              </option>
            ))}
          </select>
        </label>
        {(["size", "blur"] as const).map((key) => {
          const value = percent.format(settings[key] / 100)
          return (
            <label key={key} className="grid min-w-0 text-sm font-medium">
              <span className="flex flex-wrap justify-between gap-1">
                {m[key]}
                <bdi className="tabular-nums">{value}</bdi>
              </span>
              <input
                dir="ltr"
                type="range"
                min={key === "size" ? 50 : 4}
                step={key === "size" ? 1 : 4}
                max={100}
                aria-label={m[key]}
                aria-valuetext={value}
                value={settings[key]}
                onChange={(e) => edit({ [key]: e.currentTarget.valueAsNumber })}
                className="h-8 w-full min-w-0 cursor-pointer accent-primary"
              />
            </label>
          )
        })}
        {same && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.same}
          </p>
        )}
        <Button
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => edit(defaults)}
        >
          <RotateCcw />
          {m.reset}
        </Button>
        <Button
          disabled={failed}
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => void save()}
        >
          <Download />
          {saving ? m.saving : m.download}
        </Button>
        {state === "saveError" && (
          <p role="alert" className="text-sm text-destructive">
            {m.saveError}
          </p>
        )}
      </fieldset>
    </div>
  )
}
