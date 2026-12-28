import { useEffect, useLayoutEffect, useRef, useState } from "react"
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
import { fits, render, tileSize } from "./tile"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = LoadedImageSource & { name: string; id: number }
export default function SeamlessTextureMaker({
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
  useEffect(() => image?.cleanup, [image])
  async function open(file?: File) {
    const id = ++sequence.current
    if (file && file.size > 64 * 1024 ** 2) {
      setStatus("failed")
      return
    }
    setStatus("loading")
    try {
      let input = file
      if (!input) {
        // Procedural marble texture for comparing the joins.
        const response = await fetch(
          new URL("./assets/stone.jpg", import.meta.url)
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
        formats="PNG · JPEG · WebP · ≤ 64 MiB · ≤ 12 MP"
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
  const [overlap, setOverlap] = useState(20)
  const [mode, setMode] = useState<"original" | "repeat" | "single" | "actual">(
    "repeat"
  )
  const actual = mode === "actual"
  const single = mode === "single" || actual
  const [failed, setFailed] = useState(false)
  const [state, setState] = useState<"saving" | "saveError" | null>(null)
  const { width, height } = tileSize(photo, overlap)
  const value = new Intl.NumberFormat(lang, { style: "percent" }).format(
    overlap / 100
  )
  useLayoutEffect(() => {
    const target = canvas.current!
    try {
      if (single) {
        render(photo, overlap, !actual, target)
      } else {
        const tile = render(photo, mode === "original" ? 0 : overlap, true)
        const scale = Math.min(1, 500 / Math.max(tile.width, tile.height))
        const w = Math.max(1, Math.round(tile.width * scale))
        const h = Math.max(1, Math.round(tile.height * scale))
        target.width = w * 3
        target.height = h * 3
        const ctx = target.getContext("2d")!
        ctx.imageSmoothingQuality = "high"
        for (let y = 0; y < 3; y++)
          for (let x = 0; x < 3; x++) ctx.drawImage(tile, x * w, y * h, w, h)
      }
      target.style.setProperty("--ratio", String(target.width / target.height))
      setFailed(false)
    } catch {
      target.width = 0
      setFailed(true)
    }
  }, [photo, mode, overlap, actual, single])
  async function save() {
    setState("saving")
    try {
      const tile = actual ? canvas.current! : render(photo, overlap)
      const blob = await canvasBlob(tile, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      const stem = photo.name.replace(/\.[^.]+$/, "") || "image"
      downloadBlob(blob, fitDownloadName(stem + "-tile.png"))
      setState(null)
    } catch {
      setState("saveError")
    }
  }
  const saving = state === "saving"
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(17rem,32%)]">
      <div className="grid min-w-0 content-start gap-3">
        <div
          role="group"
          aria-label={m.preview}
          className="grid grid-cols-3 gap-1 rounded-xl bg-muted p-1"
        >
          {(["original", "repeat", "single"] as const).map((k) => (
            <button
              key={k}
              type="button"
              className="min-h-10 rounded-lg px-1 py-1 text-sm font-medium text-muted-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-sm"
              aria-pressed={k === "single" ? single : mode === k}
              onClick={() => setMode(k)}
            >
              {m[k]}
            </button>
          ))}
        </div>
        <div
          dir="ltr"
          role="region"
          aria-label={m.preview}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard panning at actual size.
          tabIndex={actual ? 0 : undefined}
          className="max-h-[35svh] min-h-32 overflow-auto rounded-xl border bg-muted/40 md:max-h-[28rem]"
        >
          <canvas
            ref={canvas}
            role="img"
            aria-label={m[mode]}
            className={`mx-auto block bg-muted bg-[conic-gradient(var(--color-border)_25%,transparent_0_50%,var(--color-border)_0_75%,transparent_0)] bg-size-[20px_20px] ${actual ? "max-w-none" : "h-auto w-full max-w-[calc(35svh*var(--ratio))] md:max-w-[calc(28rem*var(--ratio))]"}`}
          />
        </div>
        {single && (
          <Button
            variant="outline"
            className="h-auto min-h-10 justify-self-center whitespace-normal"
            onClick={() => setMode(actual ? "single" : "actual")}
          >
            {actual ? m.fit : m.actual}
          </Button>
        )}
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
        <label className="grid min-w-0 text-sm font-medium">
          <span className="flex flex-wrap justify-between gap-2">
            {m.overlap}
            <bdi>{value}</bdi>
          </span>
          <input
            className="h-10 w-full min-w-0 cursor-pointer accent-primary"
            type="range"
            min={5}
            max={50}
            step={1}
            value={overlap}
            aria-label={m.overlap}
            aria-valuetext={value}
            onChange={(e) => {
              setOverlap(e.currentTarget.valueAsNumber)
              setState(null)
              if (mode === "original") setMode("repeat")
              if (actual) setMode("single")
            }}
          />
        </label>
        <dl className="grid gap-2 border-y py-3 text-sm">
          {(
            [
              [m.original, photo.width, photo.height],
              [m.size, width, height],
            ] as const
          ).map(([label, w, h]) => (
            <div key={label} className="flex flex-wrap justify-between gap-x-2">
              <dt className="text-muted-foreground">{label}</dt>
              <dd dir="ltr" className="font-medium tabular-nums">
                {w} × {h} px
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="outline"
          className="h-auto min-h-10 whitespace-normal"
          onClick={() => {
            setOverlap(20)
            setMode("repeat")
            setState(null)
          }}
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
