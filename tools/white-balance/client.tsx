import { useRef, useState, useEffect } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { adjust, isNeutral, neutral, pick } from "./core/adjust"
import { openImage, exportPng } from "./core/image"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = Awaited<ReturnType<typeof openImage>> & {
  name: string
  id: number
}

export default function WhiteBalance({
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
  useEffect(() => () => image?.source.cleanup?.(), [image])
  async function open(file?: File) {
    const id = ++sequence.current
    setImage(null)
    setStatus("loading")
    try {
      const photo = await openImage(file)
      if (id !== sequence.current) {
        photo.source.cleanup?.()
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
        formats="PNG · JPEG · WebP · ≤ 64 MiB · ≤ 16 MP · ≤ 8192 × 8192 px"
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
      {image && <Editor key={image.id} image={image} lang={lang} m={m} />}
    </div>
  )
}

function Editor({
  image,
  lang,
  m,
}: {
  image: Photo
  lang: string
  m: Messages
}) {
  const { pixels, source } = image
  const canvas = useRef<HTMLCanvasElement>(null)
  const [settings, setSettings] = useState(neutral)
  const [view, setView] = useState<"original" | "adjusted">("adjusted")
  const [state, setState] = useState<
    "saving" | "saveError" | "unsuitable" | null
  >(null)
  const format = new Intl.NumberFormat(lang, { signDisplay: "exceptZero" })
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const ctx = canvas.current!.getContext("2d")!
      if (view === "original" || isNeutral(settings)) {
        ctx.putImageData(pixels, 0, 0)
        return
      }
      const copy = ctx.createImageData(pixels.width, pixels.height)
      copy.data.set(pixels.data)
      adjust(copy.data, settings)
      ctx.putImageData(copy, 0, 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [pixels, settings, view])

  function edit(next: typeof neutral) {
    setSettings(next)
    setView("adjusted")
    setState(null)
  }
  async function save() {
    setState("saving")
    try {
      const blob = await exportPng(
        source,
        settings,
        () => canvas.current !== null
      )
      if (blob) downloadBlob(blob, image.filename + "-balanced.png")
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
            {(["original", "adjusted"] as const).map((mode) => (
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
            {source.width} × {source.height} px
          </bdi>
        </div>
        <div className="flex min-h-36 items-center justify-center overflow-hidden rounded-xl border bg-muted/40">
          <canvas
            ref={canvas}
            width={pixels.width}
            height={pixels.height}
            role="img"
            aria-label={m[view]}
            style={
              { "--ratio": pixels.width / pixels.height } as React.CSSProperties
            }
            className="block h-auto max-h-[36svh] min-h-2 w-full max-w-[calc(36svh*var(--ratio))] min-w-2 cursor-crosshair md:max-h-[32rem] md:max-w-[calc(32rem*var(--ratio))]"
            onClick={(event) => {
              if (state === "saving") return
              const rect = event.currentTarget.getBoundingClientRect()
              const next = pick(
                pixels,
                (event.clientX - rect.left) / rect.width,
                (event.clientY - rect.top) / rect.height
              )
              if (next) edit(next)
              else setState("unsuitable")
            }}
          />
        </div>
        <p className="text-sm text-muted-foreground">{m.pick}</p>
        {state === "unsuitable" && (
          <p role="alert" className="text-sm text-destructive">
            {m.unsuitable}
          </p>
        )}
      </div>
      <fieldset
        disabled={state === "saving"}
        className="grid min-w-0 gap-3 self-start rounded-xl border bg-card p-4 sm:p-5"
      >
        {(["temperature", "tint"] as const).map((key) => (
          <label key={key} className="grid min-w-0 text-sm font-medium">
            <span className="flex flex-wrap justify-between gap-2">
              {m[key]}
              <bdi dir="ltr" className="tabular-nums">
                {format.format(settings[key])}
              </bdi>
            </span>
            <input
              dir="ltr"
              type="range"
              min="-100"
              max="100"
              aria-label={m[key]}
              value={settings[key]}
              onChange={(e) =>
                edit({ ...settings, [key]: e.currentTarget.valueAsNumber })
              }
              className="h-10 w-full min-w-0 cursor-pointer accent-primary"
            />
            <span
              dir="ltr"
              className="flex justify-between gap-2 text-xs text-muted-foreground"
            >
              <bdi>{key === "temperature" ? m.cool : m.green}</bdi>
              <bdi>{key === "temperature" ? m.warm : m.magenta}</bdi>
            </span>
          </label>
        ))}
        <Button
          variant="outline"
          className="h-auto min-h-10 max-w-full whitespace-normal"
          onClick={() => edit(neutral)}
        >
          <RotateCcw />
          {m.reset}
        </Button>
        <Button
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
