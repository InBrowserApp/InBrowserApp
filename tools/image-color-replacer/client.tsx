import { useRef, useState, useLayoutEffect } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parseHex, pixelHex, pixelIndex, recolor } from "./core/recolor"
import { ColorField } from "./color-field"
import { canvasBlob } from "@workspace/raster-image/browser-canvas"
import { openImage } from "./core/image"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = Awaited<ReturnType<typeof openImage>> & {
  name: string
  id: number
}

type Props = { lang: string; messages: Messages }

export default function ImageColorReplacer({ lang, messages: m }: Props) {
  const sequence = useRef(0)
  const [image, setImage] = useState<Photo | null>(null)
  const [status, setStatus] = useState<"loading" | "failed" | null>(null)
  async function open(file?: File) {
    const id = ++sequence.current
    setStatus("loading")
    try {
      const photo = await openImage(file)
      if (id !== sequence.current) return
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
      {image && (
        <Editor key={image.id} image={image} lang={lang} messages={m} />
      )}
    </div>
  )
}

function Editor({ image, lang, messages: m }: Props & { image: Photo }) {
  const { pixels } = image
  const canvas = useRef<HTMLCanvasElement>(null)
  const output = useRef<ImageData | null>(null)
  const [view, setView] = useState<"original" | "result">("result")
  const [source, setSource] = useState(image.sample ? "#FF8800" : "")
  const [target, setTarget] = useState("#2563EB")
  const [transparent, setTransparent] = useState(false)
  const [tolerance, setTolerance] = useState(0)
  const [preview, setPreview] = useState<{ data: ImageData; count: number }>({
    data: pixels,
    count: 0,
  })
  const [failed, setFailed] = useState(false)
  const [state, setState] = useState<
    "saving" | "saveError" | "invisible" | null
  >(null)
  const from = parseHex(source),
    to = parseHex(target)
  const valid = from !== null && (transparent || to !== null)
  useLayoutEffect(() => {
    if (!valid) {
      setPreview({ data: pixels, count: 0 })
      return
    }
    try {
      const data = (output.current ??= canvas
        .current!.getContext("2d")!
        .createImageData(pixels.width, pixels.height))
      data.data.set(pixels.data)
      setPreview({
        data,
        count: recolor(data.data, from, transparent ? null : to, tolerance),
      })
    } catch {
      setFailed(true)
    }
  }, [pixels, valid, from, to, tolerance, transparent])
  useLayoutEffect(() => {
    try {
      canvas
        .current!.getContext("2d")!
        .putImageData(view === "original" ? pixels : preview.data, 0, 0)
    } catch {
      setFailed(true)
    }
  }, [view, pixels, preview])
  if (failed)
    return (
      <p role="alert" className="text-sm text-destructive">
        {m.failed}
      </p>
    )
  const { count } = preview
  function edit() {
    setView("result")
    setState(null)
  }
  async function save() {
    setState("saving")
    try {
      const el = canvas.current!
      if (view === "original") {
        el.getContext("2d")!.putImageData(preview.data, 0, 0)
        setView("result")
      }
      const blob = await canvasBlob(el, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      if (canvas.current) downloadBlob(blob, image.filename + "-recolored.png")
      setState(null)
    } catch {
      setState("saveError")
    }
  }
  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(17rem,32%)]">
      <div className="grid min-w-0 content-start gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex max-w-full gap-1 rounded-lg bg-muted p-1">
            {(["original", "result"] as const).map((mode) => (
              <Button
                key={mode}
                aria-pressed={view === mode}
                variant={view === mode ? "outline" : "ghost"}
                className="h-auto min-h-9 min-w-0 shrink whitespace-normal"
                onClick={() => setView(mode)}
              >
                {m[mode]}
              </Button>
            ))}
          </div>
          <bdi className="text-sm text-muted-foreground">
            {pixels.width} × {pixels.height} px
          </bdi>
        </div>
        <div className="flex min-h-36 items-center justify-center border bg-muted/40">
          <canvas
            ref={canvas}
            width={pixels.width}
            height={pixels.height}
            role="img"
            aria-label={m[view]}
            style={
              { "--ratio": pixels.width / pixels.height } as React.CSSProperties
            }
            className="block h-auto max-h-[36svh] min-h-2 w-full max-w-[calc(36svh*var(--ratio))] min-w-2 cursor-crosshair bg-muted bg-[conic-gradient(var(--color-border)_25%,transparent_0_50%,var(--color-border)_0_75%,transparent_0)] bg-size-[20px_20px] md:max-h-[32rem] md:max-w-[calc(32rem*var(--ratio))]"
            onClick={(e) => {
              if (state === "saving") return
              const rect = e.currentTarget.getBoundingClientRect()
              const x = pixelIndex(
                e.clientX - rect.left,
                rect.width,
                pixels.width
              )
              const y = pixelIndex(
                e.clientY - rect.top,
                rect.height,
                pixels.height
              )
              const picked = pixelHex(pixels, x, y)
              if (!picked) {
                setState("invisible")
                return
              }
              edit()
              setSource(picked)
            }}
          />
        </div>
        <p className="text-sm text-muted-foreground">{m.pick}</p>
        {state === "invisible" && (
          <p role="alert" className="text-sm text-destructive">
            {m.invisible}
          </p>
        )}
      </div>
      <fieldset
        disabled={state === "saving"}
        className="grid min-w-0 gap-3 self-start rounded-xl border bg-card p-4 sm:p-5"
      >
        <ColorField
          label={m.source}
          optional
          value={source}
          rgb={from}
          error={m.invalid}
          change={(v) => {
            edit()
            setSource(v)
          }}
        />
        {!transparent && (
          <ColorField
            label={m.target}
            value={target}
            rgb={to}
            error={m.invalid}
            change={(v) => {
              edit()
              setTarget(v)
            }}
          />
        )}
        <label className="flex min-h-9 items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            className="size-4 accent-primary"
            checked={transparent}
            onChange={(e) => {
              edit()
              setTransparent(e.currentTarget.checked)
            }}
          />
          {m.transparent}
        </label>
        <label className="grid min-w-0 text-sm font-medium">
          <span className="flex flex-wrap justify-between gap-2">
            {m.tolerance}
            <bdi>
              {new Intl.NumberFormat(lang, { style: "percent" }).format(
                tolerance / 100
              )}
            </bdi>
          </span>
          <input
            dir="ltr"
            type="range"
            min="0"
            max="100"
            aria-label={m.tolerance}
            value={tolerance}
            onChange={(e) => {
              edit()
              setTolerance(e.currentTarget.valueAsNumber)
            }}
            className="h-10 w-full min-w-0 cursor-pointer accent-primary"
          />
        </label>
        {valid && (
          <p role="status" className="text-sm text-muted-foreground">
            {count
              ? m.matched.replace("{count}", count.toLocaleString(lang))
              : m.none}
          </p>
        )}
        <Button
          variant="outline"
          className="h-auto min-h-10 max-w-full whitespace-normal"
          onClick={() => {
            edit()
            setSource("")
            setTarget("#2563EB")
            setTolerance(0)
            setTransparent(false)
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
        <Button
          disabled={!count}
          className="h-auto min-h-11 max-w-full whitespace-normal"
          onClick={() => void save()}
        >
          <Download />
          {state === "saving" ? m.saving : m.download}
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
