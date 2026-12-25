import { useEffect, useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Camera, Download, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { openPhoto, draw, save, type Photo } from "./photo"
import {
  caption,
  colors,
  corners,
  defaults,
  formats,
  type Clock,
  type Style,
} from "./stamp"
import type english from "./messages/en.json"
export type Messages = typeof english
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 font-normal dark:scheme-dark"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const mib = 1024 * 1024

export default function Client({ messages: m }: { messages: Messages }) {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [index, setIndex] = useState(0)
  const [style, setStyle] = useState(defaults)
  const [busy, setBusy] = useState<"loading" | "saving" | null>(null)
  const [error, setError] = useState("")
  const active = useRef<AbortController | null>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const photo = photos[index]
  const label = photo ? caption(photo.clock, style) : ""
  const missing = photos.findIndex((p) => !caption(p.clock, style))
  useEffect(() => () => active.current?.abort(), [])
  useEffect(() => {
    const node = canvas.current
    if (!photo || !node) return
    node.width = photo.preview.width
    node.height = photo.preview.height
    node.getContext("2d")!.drawImage(photo.preview, 0, 0)
    draw(node, label, style)
  }, [photo, label, style])
  function cancel() {
    active.current?.abort()
    setBusy(null)
  }
  async function choose(files: File[]) {
    cancel()
    setError("")
    if (
      files.length > 20 ||
      files.some((f) => f.size > 20 * mib) ||
      files.reduce((n, f) => n + f.size, 0) > 100 * mib
    ) {
      setError(m.invalid)
      return
    }
    const job = new AbortController()
    active.current = job
    setBusy("loading")
    const items: Photo[] = []
    try {
      for (const file of files) {
        items.push(await openPhoto(file))
        if (job.signal.aborted) return
      }
      setIndex(0)
      setPhotos(items)
    } catch {
      if (!job.signal.aborted)
        setError(m.failed.replace("{name}", () => files[items.length]!.name))
    } finally {
      if (!job.signal.aborted) setBusy(null)
    }
  }
  async function download(items: Photo[]) {
    const job = new AbortController()
    active.current = job
    setError("")
    setBusy("saving")
    try {
      const { blob, name } = await save(items, style, job.signal)
      if (!job.signal.aborted) downloadBlob(blob, name)
    } catch {
      if (!job.signal.aborted) setError(m.error)
    } finally {
      if (!job.signal.aborted) setBusy(null)
    }
  }
  function edit(clock: Clock, all = false) {
    setError("")
    setPhotos(photos.map((p, i) => (all || i === index ? { ...p, clock } : p)))
  }
  function setting(
    key: "position" | "color" | "format",
    values: readonly string[]
  ) {
    return (
      <label className="grid min-w-0 gap-1.5 text-sm font-medium">
        {m[key]}
        <select
          className={select}
          value={style[key]}
          onChange={(e) => setStyle({ ...style, [key]: e.target.value })}
        >
          {values.map((v) => (
            <option key={v} value={v}>
              {key === "format" ? v : m[v as Style["position" | "color"]]}
            </option>
          ))}
        </select>
      </label>
    )
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      <FileDropPicker
        name={photo?.file.name ?? ""}
        compactName
        labels={m}
        icon={Camera}
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        formats="JPEG · PNG · WebP"
        onFiles={choose}
      />
      {(!photo || error) && (
        <p className="text-sm text-muted-foreground">{m.limits}</p>
      )}
      {busy && (
        <div className="flex flex-wrap items-center gap-3">
          <span role="status">{m[busy]}</span>
          <Button variant="outline" onClick={cancel}>
            {m.cancel}
          </Button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {photo && (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div className="grid min-w-0 gap-3 lg:sticky lg:top-20">
            {photos.length > 1 && (
              <select
                aria-label={m.photo}
                className={select}
                disabled={!!busy}
                value={index}
                onChange={(e) => {
                  setIndex(Number(e.target.value))
                  setError("")
                }}
              >
                {photos.map((p, i) => (
                  <option key={i} value={i}>
                    {`\u2066${i + 1} / ${photos.length}\u2069 · \u2068${p.file.name}\u2069`}
                  </option>
                ))}
              </select>
            )}
            <div className="grid min-w-0 place-items-center overflow-hidden rounded-xl border bg-muted/40">
              <canvas
                ref={canvas}
                aria-label={label || photo.file.name}
                className="block max-h-[52vh] max-w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                className={action}
                disabled={!!busy || !label}
                onClick={() => download([photo])}
              >
                <Download />
                {m.download}
              </Button>
              {photos.length > 1 &&
                missing !== index &&
                (missing >= 0 ? (
                  <Button
                    variant="outline"
                    className={action}
                    disabled={!!busy}
                    onClick={() => setIndex(missing)}
                  >
                    {m.next}
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    className={action}
                    disabled={!!busy}
                    onClick={() => download(photos)}
                  >
                    <Download />
                    {m.zip}
                  </Button>
                ))}
            </div>
          </div>
          <fieldset
            className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5"
            disabled={!!busy}
          >
            <div className="grid min-w-0 gap-3 sm:grid-cols-2">
              <label className="grid min-w-0 gap-1.5 text-sm font-medium">
                {m.date}
                <Input
                  type="date"
                  className="h-11 min-w-0 md:text-base dark:scheme-dark"
                  min="0001-01-01"
                  max="9999-12-31"
                  value={photo.clock.date}
                  onChange={(e) =>
                    edit({ ...photo.clock, date: e.target.value })
                  }
                />
              </label>
              <label className="grid min-w-0 gap-1.5 text-sm font-medium">
                {m.time}
                <Input
                  type="time"
                  className="h-11 min-w-0 md:text-base dark:scheme-dark"
                  disabled={!style.showTime}
                  value={photo.clock.time}
                  onChange={(e) =>
                    edit({ ...photo.clock, time: e.target.value })
                  }
                />
              </label>
            </div>
            <label className="flex min-h-9 items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4"
                checked={style.showTime}
                onChange={(e) =>
                  setStyle({ ...style, showTime: e.target.checked })
                }
              />
              {m.showTime}
            </label>
            {!label && (
              <p role="status" className="text-sm text-muted-foreground">
                {!photo.original.date && !photo.clock.date
                  ? m.missing
                  : m.needed}
              </p>
            )}
            {photo.original.date &&
              (photo.clock.date !== photo.original.date ||
                photo.clock.time !== photo.original.time) && (
                <Button
                  variant="outline"
                  className={action}
                  onClick={() => edit(photo.original)}
                >
                  <RotateCcw />
                  {m.camera}
                </Button>
              )}
            {photos.length > 1 && (
              <Button
                variant="outline"
                className={action}
                disabled={!label}
                onClick={() => edit(photo.clock, true)}
              >
                {m.apply}
              </Button>
            )}
            {setting("format", formats)}
            <div className="grid min-w-0 gap-3 sm:grid-cols-2">
              {setting("position", corners)}
              {setting("color", colors)}
            </div>
            <label className="grid gap-2 text-sm font-medium">
              {m.size}
              <input
                type="range"
                min="2"
                max="9"
                className="w-full"
                value={style.size}
                onChange={(e) =>
                  setStyle({ ...style, size: Number(e.target.value) })
                }
              />
            </label>
          </fieldset>
        </div>
      )}
    </div>
  )
}
