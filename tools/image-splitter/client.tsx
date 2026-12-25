import { useEffect, useRef, useState } from "react"
import {
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { exportTiles, extractFrame } from "@workspace/raster-image/png-tiles"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { PasteImageButton } from "@workspace/ui/components/tool/paste-image-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { tiles, type Size } from "./core/grid"
import type english from "./messages/en.json"

export type Messages = typeof english
const selectClass =
  "h-11 min-w-0 w-full rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const dimensions = ({ width, height }: Size) => width + " × " + height + " px"

function Preview({
  source,
  label,
}: {
  source: LoadedImageSource
  label: string
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const scale = Math.min(1600 / source.width, 1200 / source.height, 1)
    canvas.width = Math.max(1, Math.round(source.width * scale))
    canvas.height = Math.max(1, Math.round(source.height * scale))
    canvas
      .getContext("2d")
      ?.drawImage(source.image, 0, 0, canvas.width, canvas.height)
  }, [source])
  return (
    <canvas
      ref={ref}
      className="absolute inset-0 size-full"
      role="img"
      aria-label={label}
    />
  )
}

export default function ImageSplitter({ messages: m }: { messages: Messages }) {
  const request = useRef(0)
  const [image, setImage] = useState<{
    source: LoadedImageSource
    name: string
  }>()
  const [status, setStatus] = useState<
    "opening" | "saving" | "loadError" | "saveError" | "onePixel"
  >()
  const [grid, setGrid] = useState({ rows: 1, columns: 2 })
  const [index, setIndex] = useState(0)
  const source = image?.source
  const parts = source ? tiles(source, grid.rows, grid.columns) : []
  const selected = parts[index]
  const busy = status === "opening" || status === "saving"
  useEffect(
    () => () => {
      request.current++
    },
    []
  )
  useEffect(() => () => source?.cleanup?.(), [source])

  async function open(file: File) {
    const id = ++request.current
    setStatus("opening")
    try {
      if (file.size > 50 * 1024 ** 2) throw new Error("File too large")
      const next = await loadStillPhotoSource(
        file,
        undefined,
        ({ width, height }) => width * height <= 40000000
      )
      if (id !== request.current) {
        next.cleanup?.()
        return
      }
      if (next.width * next.height === 1) {
        next.cleanup?.()
        setStatus("onePixel")
        return
      }
      setImage({ source: next, name: file.name })
      setGrid({
        rows: next.height >= next.width ? 2 : 1,
        columns: next.width >= next.height ? 2 : 1,
      })
      setIndex(0)
      setStatus(undefined)
    } catch {
      if (id === request.current) setStatus("loadError")
    }
  }
  async function save(all: boolean) {
    if (!source || !selected || busy) return
    const id = request.current
    setStatus("saving")
    try {
      const file = all
        ? await exportTiles(source, parts)
        : await extractFrame(source, selected)
      if (id !== request.current) return
      downloadBlob(file, all ? "tiles.zip" : selected.name)
      setStatus(undefined)
    } catch {
      if (id === request.current) setStatus("saveError")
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
      />
      <div className="flex flex-wrap items-center justify-center gap-3">
        <PasteImageButton
          label={m.paste}
          fallback={m.fallback}
          onImage={open}
        />
        {status && (
          <p
            role={busy ? "status" : "alert"}
            className={busy ? "text-sm" : "text-sm text-destructive"}
          >
            {m[status]}
          </p>
        )}
      </div>
      {source && (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="grid min-w-0 gap-3 rounded-xl border bg-card p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-medium">{m.preview}</h2>
              <p className="text-sm text-muted-foreground">
                {m.original} <bdi dir="ltr">{dimensions(source)}</bdi>
              </p>
            </div>
            <div
              dir="ltr"
              className="relative mx-auto overflow-hidden bg-muted"
              style={{
                width:
                  "min(100%, " + (480 * source.width) / source.height + "px)",
                aspectRatio: source.width + "/" + source.height,
              }}
            >
              <Preview source={source} label={m.preview} />
              {parts.map((part, i) => (
                <button
                  type="button"
                  key={part.name}
                  aria-label={part.name + " · " + dimensions(part)}
                  aria-pressed={i === index}
                  tabIndex={-1}
                  disabled={busy}
                  onClick={() => setIndex(i)}
                  className="group [container-type:size] absolute grid place-items-center overflow-hidden border border-white/90 shadow-[inset_0_0_0_1px_#0006] hover:bg-white/15 aria-pressed:ring-3 aria-pressed:ring-sky-400 aria-pressed:ring-inset"
                  style={{
                    left: (100 * part.x) / source.width + "%",
                    top: (100 * part.y) / source.height + "%",
                    width: (100 * part.width) / source.width + "%",
                    height: (100 * part.height) / source.height + "%",
                  }}
                >
                  <span className="hidden rounded-full bg-black/70 px-1.5 py-0.5 text-xs font-semibold text-white group-aria-pressed:bg-sky-700 [@container(min-width:34px)_and_(min-height:24px)]:block">
                    {i + 1}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <fieldset
            disabled={busy}
            className="grid min-w-0 gap-4 rounded-xl border bg-card p-4"
          >
            <div className="grid grid-cols-2 gap-3">
              {(["rows", "columns"] as const).map((k) => (
                <label
                  key={k}
                  className="grid min-w-0 grid-rows-[1fr_auto] gap-1.5 text-sm font-medium"
                >
                  {m[k]}
                  <select
                    className={selectClass}
                    value={grid[k]}
                    onChange={(e) => {
                      setGrid({ ...grid, [k]: Number(e.target.value) })
                      setIndex(0)
                      setStatus(undefined)
                    }}
                  >
                    {Array.from(
                      {
                        length: Math.min(
                          10,
                          k === "rows" ? source.height : source.width
                        ),
                      },
                      (_, i) => (
                        <option key={i}>{i + 1}</option>
                      )
                    )}
                  </select>
                </label>
              ))}
            </div>
            {selected ? (
              <>
                <label className="grid min-w-0 gap-1.5 text-sm font-medium">
                  {m.tile}
                  <select
                    dir="ltr"
                    className={selectClass}
                    value={index}
                    onChange={(e) => setIndex(Number(e.target.value))}
                  >
                    {parts.map((t, i) => (
                      <option key={t.name} value={i}>
                        {i + 1} · {dimensions(t)}
                      </option>
                    ))}
                  </select>
                </label>
                <p className="text-sm text-muted-foreground">{m.hint}</p>
                <Button
                  className="h-auto min-h-11 whitespace-normal"
                  onClick={() => void save(true)}
                >
                  <Download />
                  {m.all}
                </Button>
                <Button
                  className="h-auto min-h-11 whitespace-normal"
                  variant="outline"
                  onClick={() => void save(false)}
                >
                  <Download />
                  {m.single}
                </Button>
              </>
            ) : (
              <p role="alert" className="text-sm text-destructive">
                {m.gridError}
              </p>
            )}
          </fieldset>
        </div>
      )}
    </div>
  )
}
