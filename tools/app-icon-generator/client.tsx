import { useEffect, useId, useRef, useState } from "react"
import {
  loadStillPhotoSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Field,
  FieldLabel,
  FieldError,
} from "@workspace/ui/components/ui/field"
import { Input } from "@workspace/ui/components/ui/input"
import { Slider } from "@workspace/ui/components/ui/slider"
import { Download, FileImage, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { cn } from "@workspace/ui/lib/utils"
import { normalizeBackground, type IconMode } from "./core/assets"
import { exportIconZip, paintIcon } from "./image"
import type { Messages } from "./messages"

const previews = [
  { label: "ios", mode: "ios", mask: "rounded-[23%]" },
  { label: "androidRounded", mode: "legacy", mask: "rounded-[27%]" },
  { label: "androidCircle", mode: "round", mask: "rounded-full" },
  { label: "playStore", mode: "play", mask: "rounded-[20%]" },
] as const

function Preview({
  source,
  mode,
  background,
  percentage,
  label,
  mask,
}: {
  source: LoadedImageSource
  mode: IconMode
  background: string
  percentage: number
  label: string
  mask: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (canvas.current)
      paintIcon(canvas.current, source, background, percentage, mode)
  }, [source, mode, background, percentage])
  return (
    <figure className="grid min-w-0 place-items-center gap-2">
      <div className="flex aspect-square w-full max-w-40 items-center justify-center rounded-lg border bg-muted/40 p-4">
        <canvas
          ref={canvas}
          width={128}
          height={128}
          role="img"
          aria-label={label}
          className={cn(
            "block h-auto w-full max-w-28 border border-black/10 dark:border-white/15",
            mask
          )}
        />
      </div>
      <figcaption className="text-center text-xs text-muted-foreground">
        {label}
      </figcaption>
    </figure>
  )
}

const defaultBackground = "#FFFFFF"

export default function AppIconGenerator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const sequence = useRef(0)
  const bgId = useId()
  const [image, setImage] = useState<{
    file: File
    source: LoadedImageSource
  } | null>(null)
  const [color, setColor] = useState({
    text: defaultBackground,
    value: defaultBackground,
  })
  const [percentage, setPercentage] = useState(100)
  const [reading, setReading] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState<"readError" | "exportError" | null>(null)
  const percent = new Intl.NumberFormat(lang, { style: "percent" }).format(
    percentage / 100
  )
  const direction = lang === "ar" || lang === "he" ? "rtl" : "ltr"
  const invalidColor = !normalizeBackground(color.text)
  const busy = reading || exporting

  useEffect(
    () => () => {
      sequence.current++
    },
    []
  )
  useEffect(() => () => image?.source.cleanup?.(), [image])

  async function open(file: File) {
    const id = ++sequence.current
    setReading(true)
    setError(null)
    try {
      const source = await loadStillPhotoSource(file)
      if (id === sequence.current) setImage({ file, source })
      else source.cleanup?.()
    } catch {
      if (id === sequence.current) setError("readError")
    } finally {
      if (id === sequence.current) setReading(false)
    }
  }

  function updateColor(text: string) {
    const value = normalizeBackground(text)
    setColor((previous) => ({ text, value: value ?? previous.value }))
  }

  async function save() {
    if (!image || busy || invalidColor) return
    const id = sequence.current
    setExporting(true)
    setError(null)
    try {
      const zip = await exportIconZip(image.source, color.value, percentage)
      const stem = image.file.name.replace(/\.[^.]+$/, "") || "app"
      if (id === sequence.current) downloadBlob(zip, `${stem}-app-icons.zip`)
    } catch {
      if (id === sequence.current) setError("exportError")
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={image?.file.name ?? ""}
        accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
        formats="PNG, JPG, WebP"
        icon={FileImage}
        labels={{
          chooseFile: m.chooseImage,
          changeFile: m.replaceImage,
          dropHint: m.dropImage,
        }}
        onFile={(file) => void open(file)}
      />
      {reading && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.reading}
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {m[error]}
        </p>
      )}
      {image && (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-5">
            <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_auto]">
              <Field data-invalid={invalidColor || undefined} className="gap-2">
                <FieldLabel htmlFor={bgId}>{m.background}</FieldLabel>
                <div className="flex gap-2">
                  <Input
                    type="color"
                    value={color.value}
                    disabled={busy}
                    onChange={(event) =>
                      updateColor(event.currentTarget.value.toUpperCase())
                    }
                    aria-label={m.pickBackground}
                    className="h-11 w-11 shrink-0 cursor-pointer p-1 sm:h-9 sm:w-9"
                  />
                  <Input
                    id={bgId}
                    dir="ltr"
                    spellCheck={false}
                    autoComplete="off"
                    value={color.text}
                    disabled={busy}
                    aria-invalid={invalidColor || undefined}
                    aria-describedby={
                      invalidColor ? `${bgId}-error` : undefined
                    }
                    onChange={(event) => updateColor(event.currentTarget.value)}
                    className="h-11 min-w-0 font-mono sm:h-9"
                  />
                </div>
                {invalidColor && (
                  <FieldError id={`${bgId}-error`}>{m.invalidColor}</FieldError>
                )}
              </Field>
              <div className="grid gap-2">
                <div className="flex flex-wrap justify-between gap-1 text-sm font-medium">
                  <span>{m.artworkSize}</span>
                  <bdi className="tabular-nums">{percent}</bdi>
                </div>
                <Slider
                  dir={direction}
                  aria-label={m.artworkSize}
                  aria-valuetext={percent}
                  value={[percentage]}
                  min={50}
                  max={100}
                  disabled={busy}
                  onValueChange={([value]) => setPercentage(value!)}
                  className="h-11 px-1 sm:h-9"
                />
              </div>
              <Button
                type="button"
                className="min-h-11 justify-self-end sm:col-span-2 sm:min-h-9 lg:col-span-1 lg:mt-7"
                disabled={busy || invalidColor}
                onClick={() => void save()}
              >
                {exporting ? (
                  <LoaderCircle
                    className="motion-safe:animate-spin"
                    data-icon="inline-start"
                  />
                ) : (
                  <Download data-icon="inline-start" />
                )}
                {exporting ? m.exporting : m.download}
              </Button>
            </div>
            <div className="grid gap-2">
              <h2 className="text-sm font-medium">{m.preview}</h2>
              <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-4">
                {previews.map(({ label, mode, mask }) => (
                  <Preview
                    key={label}
                    source={image.source}
                    mode={mode}
                    mask={mask}
                    background={color.value}
                    percentage={percentage}
                    label={m[label]}
                  />
                ))}
              </div>
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
