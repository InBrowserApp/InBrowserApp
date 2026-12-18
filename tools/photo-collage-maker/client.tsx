import { Adjustment } from "./adjustment"
import { useEffect, useRef, useState } from "react"
import { canvasBlob } from "@workspace/raster-image/browser-canvas"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { DocumentIconButton } from "@workspace/ui/components/tool/document-icon-button"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ChevronLeft,
  ChevronRight,
  Trash2,
  Download,
  ImageIcon,
  RotateCcw,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  centered,
  crop,
  frames,
  prepare,
  sizes,
  type Photo,
} from "./core/collage"
import { Preview } from "./preview"
import type english from "./messages/en.json"

export default function Client({
  lang,
  messages: m,
}: {
  lang: string
  messages: typeof english
}) {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [selected, select] = useState(0)
  const [format, setFormat] = useState<keyof typeof sizes>("square")
  const [featured, setFeatured] = useState(false)
  const [gap, setGap] = useState(12)
  const [background, setBackground] = useState("white")
  const [busy, setBusy] = useState("")
  const [error, setError] = useState("")
  const canvas = useRef<HTMLCanvasElement>(null)
  const active = useRef(true)
  useEffect(() => {
    active.current = true
    return () => {
      active.current = false
    }
  }, [])
  const size = sizes[format]
  const photo = photos[selected]
  const cells = frames(size, photos.length, featured, gap)
  const area = photo && crop(photo, cells[selected]!)
  const label = (i: number) =>
    m.photo
      .replace("{n}", (i + 1).toLocaleString(lang))
      .replace("{total}", photos.length.toLocaleString(lang))
  async function add(files: File[]) {
    setBusy(m.reading)
    setError("")
    const next = [...photos]
    let invalid = false
    let limit = false
    for (const file of files) {
      if (next.length === 6) {
        limit = true
        break
      }
      try {
        next.push(await prepare(file))
      } catch {
        invalid = true
      }
      if (!active.current) return
    }
    setPhotos(next)
    setBusy("")
    setError([invalid && m.invalid, limit && m.limit].filter(Boolean).join(" "))
  }
  async function save() {
    setBusy(m.saving)
    setError("")
    try {
      const blob = await canvasBlob(canvas.current!, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      if (active.current) downloadBlob(blob, "collage.png")
    } catch {
      setError(m.failed)
    } finally {
      setBusy("")
    }
  }
  function adjust(index: number, patch: Partial<typeof centered>) {
    setPhotos((current) =>
      current.map((p, i) => (index === i ? { ...p, ...patch } : p))
    )
  }
  function move(to: number) {
    const next = [...photos]
    next[selected] = next[to]!
    next[to] = photo!
    setPhotos(next)
    select(to)
  }
  function remove(all = false) {
    const next = all ? [] : photos.filter((p) => p !== photo)
    setPhotos(next)
    select(Math.max(0, Math.min(selected, next.length - 1)))
    setError("")
  }
  return (
    <div className="grid min-w-0 gap-4 [overflow-wrap:anywhere]">
      {busy ? (
        <p role="status" className="rounded-lg border p-4 text-sm">
          {busy}
        </p>
      ) : (
        <FileDropPicker
          name={photo ? "collage.png" : ""}
          labels={m}
          icon={ImageIcon}
          accept="image/png,image/jpeg,image/webp"
          formats="JPG · PNG · WebP"
          onFiles={add}
        />
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {photos.length === 1 && (
        <p role="status" className="text-sm">
          {m.more}
        </p>
      )}
      {photo && area && (
        <fieldset
          disabled={!!busy}
          className="grid min-w-0 items-start gap-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
        >
          <Preview
            photos={photos}
            size={size}
            cells={cells}
            background={background}
            selected={selected}
            select={select}
            adjust={adjust}
            canvas={canvas}
            label={label}
            m={m}
          />
          <div className="grid min-w-0 gap-4">
            <div className="grid min-w-0 gap-2 rounded-xl border bg-muted/30 p-3">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-sm font-semibold" role="status">
                  {label(selected)}
                </span>
                <div className="flex">
                  <DocumentIconButton
                    label={m.previous}
                    disabled={!selected}
                    onClick={() => move(selected - 1)}
                  >
                    <ChevronLeft className="rtl:rotate-180" />
                  </DocumentIconButton>
                  <DocumentIconButton
                    label={m.next}
                    disabled={selected === photos.length - 1}
                    onClick={() => move(selected + 1)}
                  >
                    <ChevronRight className="rtl:rotate-180" />
                  </DocumentIconButton>
                  <DocumentIconButton
                    label={m.reset}
                    onClick={() => adjust(selected, centered)}
                  >
                    <RotateCcw />
                  </DocumentIconButton>
                  <DocumentIconButton label={m.remove} onClick={() => remove()}>
                    <Trash2 />
                  </DocumentIconButton>
                </div>
              </div>
              <bdi
                className="truncate text-sm text-muted-foreground"
                title={photo.name}
              >
                {photo.name}
              </bdi>
              <Adjustment
                lang={lang}
                title={m.zoom}
                value={photo.zoom}
                min={100}
                max={300}
                change={(zoom) => adjust(selected, { zoom })}
              />
              {(["x", "y"] as const).map((axis) => (
                <Adjustment
                  key={axis}
                  lang={lang}
                  title={m[axis]}
                  value={photo[axis]}
                  change={(value) => adjust(selected, { [axis]: value })}
                  disabled={
                    (axis === "x" ? area.travelX : area.travelY) < 0.001
                  }
                />
              ))}
            </div>
            <div className="grid gap-3 [&_label]:grid [&_label]:min-w-0 [&_label]:gap-1.5 [&_label]:text-sm [&_label]:font-medium [&_select]:h-11 [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-input [&_select]:bg-background [&_select]:px-2 [&_select]:text-base [&_select]:font-normal dark:[&_select]:scheme-dark">
              <label>
                {m.format}
                <select
                  value={format}
                  onChange={(e) =>
                    setFormat(e.target.value as keyof typeof sizes)
                  }
                >
                  {(Object.keys(sizes) as Array<keyof typeof sizes>).map(
                    (key) => (
                      <option key={key} value={key}>
                        {m[key]} · {"\u2066"}
                        {sizes[key].width} × {sizes[key].height}
                        {"\u2069"}
                      </option>
                    )
                  )}
                </select>
              </label>
              <label>
                {m.layout}
                <select
                  value={featured ? "featured" : "balanced"}
                  disabled={photos.length === 1}
                  onChange={(e) => setFeatured(e.target.value === "featured")}
                >
                  <option value="balanced">{m.balanced}</option>
                  <option value="featured">{m.featured}</option>
                </select>
              </label>
              <label>
                {m.background}
                <select
                  value={background}
                  onChange={(e) => setBackground(e.target.value)}
                >
                  <option value="white">{m.white}</option>
                  <option value="black">{m.black}</option>
                </select>
              </label>
            </div>
            <Adjustment
              lang={lang}
              title={m.gap}
              value={gap}
              max={48}
              pixels
              change={setGap}
            />
            <div className="flex flex-wrap gap-2">
              <Button
                disabled={photos.length < 2}
                className="h-auto min-h-11 whitespace-normal"
                onClick={save}
              >
                <Download />
                {m.download}
              </Button>
              <Button
                variant="outline"
                className="h-11"
                onClick={() => remove(true)}
              >
                {m.clear}
              </Button>
            </div>
          </div>
        </fieldset>
      )}
    </div>
  )
}
