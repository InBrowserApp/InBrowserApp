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
import { Field, FieldLabel } from "@workspace/ui/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import { Download, FileImage, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { iconSizes, type Framing } from "./core/icon"
import { exportIcns, paintIcon } from "./image"
import type { Messages } from "./messages"

const previewSizes = [16, 32, 64, 128] as const

function Preview({
  source,
  size,
  framing,
  label,
}: {
  source: LoadedImageSource
  size: number
  framing: Framing
  label: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (canvas.current) paintIcon(canvas.current, source, framing)
  }, [source, size, framing])
  return (
    <figure className="grid min-w-0 place-items-center gap-2">
      <div className="flex aspect-square w-full max-w-40 items-center justify-center rounded-md border bg-[conic-gradient(var(--muted)_25%,var(--background)_0_50%,var(--muted)_0_75%,var(--background)_0)] bg-size-[16px_16px]">
        <canvas
          ref={canvas}
          width={size}
          height={size}
          className="block h-auto max-w-full"
          role="img"
          aria-label={label}
        />
      </div>
      <figcaption className="text-center text-xs text-muted-foreground">
        {label}
      </figcaption>
    </figure>
  )
}

export default function PngToIcnsConverter({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const sequence = useRef(0)
  const framingId = useId()
  const [image, setImage] = useState<{
    file: File
    source: LoadedImageSource
  } | null>(null)
  const [framing, setFraming] = useState<Framing>("fit")
  const [reading, setReading] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState<"readError" | "exportError" | null>(null)
  const number = new Intl.NumberFormat(lang)
  const direction = lang === "ar" || lang === "he" ? "rtl" : "ltr"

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
      const source = await loadStillPhotoSource(file, ["PNG"])
      if (id === sequence.current) {
        setImage({ file, source })
        setFraming("fit")
      } else {
        source.cleanup?.()
      }
    } catch {
      if (id === sequence.current) setError("readError")
    } finally {
      if (id === sequence.current) setReading(false)
    }
  }

  async function save() {
    if (!image || reading || exporting) return
    const id = sequence.current
    setExporting(true)
    setError(null)
    try {
      const icon = await exportIcns(image.source, framing)
      const stem = image.file.name.replace(/\.[^.]+$/, "") || "icon"
      if (id === sequence.current) downloadBlob(icon, `${stem}.icns`)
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
        accept="image/png,.png"
        formats="PNG"
        icon={FileImage}
        labels={{
          chooseFile: m.choosePng,
          changeFile: m.replacePng,
          dropHint: m.dropPng,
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
            <div className="flex flex-wrap items-end justify-between gap-3">
              {image.source.width !== image.source.height && (
                <Field className="w-full gap-2 sm:max-w-64">
                  <FieldLabel htmlFor={framingId}>{m.framing}</FieldLabel>
                  <Select
                    dir={direction}
                    disabled={reading || exporting}
                    value={framing}
                    onValueChange={(value) => setFraming(value as Framing)}
                  >
                    <SelectTrigger
                      id={framingId}
                      className="min-h-11 w-full sm:min-h-9"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fit">{m.fit}</SelectItem>
                      <SelectItem value="fill">{m.fill}</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              )}
              <Button
                type="button"
                className="ms-auto min-h-11 sm:min-h-9"
                disabled={reading || exporting}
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
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {previewSizes.map((size) => (
                  <Preview
                    key={size}
                    source={image.source}
                    size={size}
                    framing={framing}
                    label={m.sizePreview.replace("{size}", number.format(size))}
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">{m.sizes}</span>
              <bdi>
                {new Intl.ListFormat(lang).format(
                  iconSizes.map((size) => number.format(size))
                )}{" "}
                px
              </bdi>
            </div>
          </ToolPanelCardContent>
        </ToolPanelCard>
      )}
    </div>
  )
}
