import {
  type ReactNode,
  useCallback,
  useRef,
  useState,
  useEffect,
  useLayoutEffect,
} from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { canvasBlob } from "@workspace/raster-image/browser-canvas"
import { openImage } from "./core/image"
import type english from "./messages/en.json"
type Messages = Omit<typeof english, "sharpened"> & { processed: string }
type Filter = {
  sample?: URL
  controls?: ReactNode
  reset?: () => void
  initial: number
  neutral?: number
  min?: number
  max: number
  step: number
  suffix: string
  format: (amount: number, lang: string) => string
  prepare: (
    source: ImageData,
    amount: number
  ) => (output: ImageData, top: number) => void
}
type Photo = Awaited<ReturnType<typeof openImage>> & {
  name: string
  id: number
}

export default function ImageEditor({
  lang,
  messages: m,
  filter,
}: {
  lang: string
  messages: Messages
  filter: Filter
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

  async function open(file?: File) {
    const id = ++sequence.current
    setStatus("loading")
    try {
      const photo = await openImage(file, filter.sample)
      if (id !== sequence.current) return
      filter.reset?.()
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
        formats="PNG · JPEG · WebP · ≤ 64 MiB · ≤ 12 MP · ≤ 8192×8192 px"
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
        <Editor
          key={image.id}
          image={image}
          loading={status === "loading"}
          filter={filter}
          lang={lang}
          m={m}
        />
      )}
    </div>
  )
}

const button = "h-auto min-h-10 max-w-full whitespace-normal"
function Editor({
  loading,
  image,
  filter,
  lang,
  m,
}: {
  filter: Filter
  loading: boolean
  image: Photo
  lang: string
  m: Messages
}) {
  const { pixels } = image
  const { width, height } = pixels
  const canvas = useRef<HTMLCanvasElement>(null)
  const [amount, setAmount] = useState(filter.initial)
  const [view, setView] = useState<"original" | "processed">("processed")
  const [actual, setActual] = useState(false)
  const [state, setState] = useState<
    "processing" | "saving" | "renderError" | "saveError" | null
  >("processing")
  const valueLabel = filter.format(amount, lang)
  const drawOriginal = useCallback(
    (node: HTMLCanvasElement | null) => {
      node?.getContext("2d")?.putImageData(pixels, 0, 0)
    },
    [pixels]
  )
  useLayoutEffect(() => {
    const ctx = canvas.current!.getContext("2d")
    if (!ctx) {
      setState("renderError")
      return
    }
    setState("processing")
    const rows = Math.max(1, Math.floor(160000 / width))
    let top = 0
    let timer: number
    let render: ReturnType<Filter["prepare"]> | undefined
    function run() {
      try {
        if (amount === (filter.neutral ?? 0)) {
          ctx!.putImageData(pixels, 0, 0)
          setState(null)
          return
        }
        const strip = ctx!.createImageData(width, Math.min(height - top, rows))
        render ??= filter.prepare(pixels, amount)
        render(strip, top)
        ctx!.putImageData(strip, 0, top)
        top += strip.height
        if (top < height) timer = window.setTimeout(run, 0)
        else setState(null)
      } catch {
        setState("renderError")
      }
    }
    timer = window.setTimeout(run, 0)
    return () => window.clearTimeout(timer)
  }, [amount, pixels, width, height, filter])
  async function save() {
    setState("saving")
    try {
      const blob = await canvasBlob(canvas.current!, "image/png", 1)
      if (!blob) throw new Error("PNG unavailable")
      if (canvas.current)
        downloadBlob(blob, image.filename + filter.suffix + ".png")
      setState(null)
    } catch {
      setState("saveError")
    }
  }
  const size = actual
    ? "block max-w-none"
    : "mx-auto block h-auto max-h-[42svh] min-h-px min-w-px max-w-full object-contain md:max-h-[32rem]"
  return (
    <div className="grid min-w-0 items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(17rem,32%)]">
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex max-w-full gap-1 rounded-lg bg-muted p-1">
            {(["original", "processed"] as const).map((v) => (
              <Button
                key={v}
                className="h-auto min-h-10 min-w-0 shrink whitespace-normal"
                variant={view === v ? "outline" : "ghost"}
                aria-pressed={view === v}
                onClick={() => setView(v)}
              >
                {m[v]}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            className={button}
            onClick={() => setActual(!actual)}
          >
            {actual ? m.fit : m.actual}
          </Button>
        </div>
        <div
          dir="ltr"
          className="max-h-[42svh] overflow-auto rounded-xl border bg-muted/50 md:max-h-[32rem]"
          role="region"
          aria-label={m[view]}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Pan the full-size image with the keyboard.
          tabIndex={actual ? 0 : undefined}
        >
          <canvas
            width={width}
            height={height}
            ref={canvas}
            role="img"
            aria-label={m.processed}
            className={view === "original" ? "hidden" : size}
          />
          {view === "original" && (
            <canvas
              width={width}
              height={height}
              className={size}
              role="img"
              aria-label={m.original}
              ref={drawOriginal}
            />
          )}
        </div>
        <bdi className="text-sm text-muted-foreground">
          {width} × {height} px
        </bdi>
      </div>
      <fieldset
        className="grid min-w-0 gap-3 rounded-xl border bg-card p-4"
        disabled={loading || state === "saving"}
        onChange={() => setView("processed")}
      >
        <label className="grid min-w-0 text-sm font-medium">
          <span className="flex flex-wrap justify-between gap-2">
            {m.amount}
            <bdi aria-hidden="true" className="tabular-nums">
              {valueLabel}
            </bdi>
          </span>
          <input
            type="range"
            dir="ltr"
            aria-valuetext={valueLabel}
            min={filter.min ?? 0}
            max={filter.max}
            step={filter.step}
            className="h-10 w-full min-w-0 cursor-pointer accent-primary"
            value={amount}
            onChange={(e) => setAmount(e.target.valueAsNumber)}
          />
        </label>
        {filter.controls}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="outline"
          className={button}
          onClick={() => {
            filter.reset?.()
            setAmount(filter.initial)
            setView("processed")
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
        <Button
          className={button}
          disabled={state !== null && state !== "saveError"}
          onClick={() => void save()}
        >
          <Download />
          {state === "saving" ? m.saving : m.download}
        </Button>
        {state === "processing" && (
          <p role="status" className="text-sm">
            {m.processing}
          </p>
        )}
        {(state === "renderError" || state === "saveError") && (
          <p role="alert" className="text-sm text-destructive">
            {m.saveError}
          </p>
        )}
      </fieldset>
    </div>
  )
}
