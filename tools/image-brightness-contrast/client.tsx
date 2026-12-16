import { useRef, useState, useEffect } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, ImageIcon, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { adjust, neutral } from "./core/adjust"
import { openImage, exportPng } from "./core/image"
import type english from "./messages/en.json"
export type Messages = typeof english
type Photo = Awaited<ReturnType<typeof openImage>> & {
  name: string
  id: number
}

export default function ImageBrightnessContrast({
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
  const [original, setOriginal] = useState(false)
  const [state, setState] = useState<"saving" | "saveError" | null>(null)
  const format = new Intl.NumberFormat(lang, { signDisplay: "exceptZero" })
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const ctx = canvas.current!.getContext("2d")!
      if (original) {
        ctx.putImageData(pixels, 0, 0)
        return
      }
      const copy = ctx.createImageData(pixels.width, pixels.height)
      copy.data.set(pixels.data)
      adjust(copy.data, settings)
      ctx.putImageData(copy, 0, 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [pixels, settings, original])

  async function save() {
    setState("saving")
    try {
      const blob = await exportPng(source, settings)
      if (canvas.current) downloadBlob(blob, image.filename + "-adjusted.png")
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
                aria-pressed={original === (mode === "original")}
                variant={
                  original === (mode === "original") ? "outline" : "ghost"
                }
                className="h-auto min-h-9 min-w-0 shrink whitespace-normal"
                onClick={() => setOriginal(mode === "original")}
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
            aria-label={original ? m.original : m.adjusted}
            className="block h-auto max-h-[36svh] max-w-full object-contain md:max-h-[32rem]"
          />
        </div>
      </div>
      <fieldset
        disabled={state === "saving"}
        className="grid min-w-0 gap-3 self-start rounded-xl border bg-card p-4 sm:p-5"
      >
        {(["brightness", "contrast", "saturation"] as const).map((key) => (
          <label key={key} className="grid min-w-0 text-sm font-medium">
            <span className="flex flex-wrap justify-between gap-2">
              {m[key]}
              <bdi className="tabular-nums">{format.format(settings[key])}</bdi>
            </span>
            <input
              dir="ltr"
              type="range"
              min="-100"
              max="100"
              aria-label={m[key]}
              value={settings[key]}
              onChange={(e) => {
                setOriginal(false)
                setSettings({
                  ...settings,
                  [key]: e.currentTarget.valueAsNumber,
                })
              }}
              className="h-10 w-full min-w-0 cursor-pointer accent-primary"
            />
          </label>
        ))}
        <Button
          variant="outline"
          className="h-auto min-h-10 max-w-full whitespace-normal"
          onClick={() => {
            setSettings(neutral)
            setOriginal(false)
          }}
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
