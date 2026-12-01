import { useEffect, useId, useRef, useState } from "react"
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
import { Slider } from "@workspace/ui/components/ui/slider"
import { Download, ImageIcon, LoaderCircle } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { VisionType } from "./core/matrices"
import { simulate } from "./core/simulation"
import exampleUrl from "./example.png?url"
import { exportImage, openImage, type OpenImage } from "./image"
import type { Messages } from "./messages"

const visionTypes = ["protan", "deutan", "tritan"] as const

function ImagePreview({
  pixels,
  label,
  type,
  strength = 0,
}: {
  pixels: ImageData
  label: string
  type?: VisionType
  strength?: number
}) {
  const preview = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const image =
        !type || strength === 0
          ? pixels
          : new ImageData(
              new Uint8ClampedArray(pixels.data),
              pixels.width,
              pixels.height
            )
      if (type && strength > 0) simulate(image.data, type, strength)
      preview.current?.getContext("2d")?.putImageData(image, 0, 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [pixels, type, strength])

  return (
    <figure className="min-w-0">
      <figcaption className="mb-2 text-sm font-medium">{label}</figcaption>
      <div className="flex min-h-40 items-center justify-center overflow-hidden rounded-md border bg-muted/35 p-2">
        <canvas
          ref={preview}
          width={pixels.width}
          height={pixels.height}
          role="img"
          aria-label={label}
          className="block h-auto max-h-[28rem] max-w-full object-contain"
        />
      </div>
    </figure>
  )
}

export default function ColorBlindnessSimulator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const sequence = useRef(0)
  const typeId = useId()
  const [image, setImage] = useState<OpenImage | null>(null)
  const [type, setType] = useState<VisionType>("deutan")
  const [strength, setStrength] = useState(100)
  const [reading, setReading] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [error, setError] = useState<"readError" | "exportError" | null>(null)

  useEffect(
    () => () => {
      sequence.current++
    },
    []
  )
  useEffect(() => () => image?.source.cleanup?.(), [image])

  const direction = lang === "ar" || lang === "he" ? "rtl" : "ltr"
  const percent = new Intl.NumberFormat(lang, { style: "percent" }).format(
    strength / 100
  )
  const number = new Intl.NumberFormat(lang)

  async function open(file: File | Promise<File>) {
    const id = ++sequence.current
    setReading(true)
    setError(null)
    try {
      const selected = await openImage(await file)
      if (id === sequence.current) setImage(selected)
      else selected.source.cleanup?.()
    } catch {
      if (id === sequence.current) setError("readError")
    } finally {
      if (id === sequence.current) setReading(false)
    }
  }

  async function save() {
    if (!image || exporting) return
    const id = sequence.current
    setExporting(true)
    setError(null)
    try {
      const result = await exportImage(image.source, type, strength)
      const filename = image.file.name.replace(/\.[^.]+$/, "") || "image"
      downloadBlob(result, `${filename}-${type}-${strength}.png`)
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
        icon={ImageIcon}
        labels={{
          chooseFile: m.selectImage,
          changeFile: m.replaceImage,
          dropHint: m.dropImage,
        }}
        example={{
          label: m.tryExample,
          onClick: () =>
            void open(
              fetch(exampleUrl).then(
                async (response) =>
                  new File([await response.blob()], m.exampleName, {
                    type: "image/png",
                  })
              )
            ),
        }}
        onFile={(file) => void open(file)}
      />
      {reading ? (
        <p role="status" className="text-sm text-muted-foreground">
          {m.readingImage}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {m[error]}
        </p>
      ) : null}
      {image ? (
        <ToolPanelCard>
          <ToolPanelCardContent className="gap-5">
            <div className="grid items-end gap-4 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_auto]">
              <Field className="gap-2">
                <FieldLabel htmlFor={typeId}>{m.visionType}</FieldLabel>
                <Select
                  dir={direction}
                  value={type}
                  onValueChange={(value) => setType(value as VisionType)}
                >
                  <SelectTrigger id={typeId} className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {visionTypes.map((item) => (
                      <SelectItem key={item} value={item}>
                        {m[item]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <div className="grid gap-2">
                <div className="flex flex-wrap justify-between gap-1 text-sm font-medium">
                  <span>{m.strength}</span>
                  <span className="tabular-nums">{percent}</span>
                </div>
                <Slider
                  dir={direction}
                  aria-label={m.strength}
                  aria-valuetext={percent}
                  value={[strength]}
                  onValueChange={([value]) => setStrength(value!)}
                  className="h-9 px-1"
                />
              </div>
              <Button
                type="button"
                className="min-h-11 justify-self-start sm:min-h-9 lg:justify-self-end"
                disabled={exporting || reading}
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
            <div className="grid gap-4 sm:grid-cols-2">
              <ImagePreview pixels={image.preview} label={m.original} />
              <ImagePreview
                pixels={image.preview}
                label={m.simulated}
                type={type}
                strength={strength}
              />
            </div>
            <bdi className="text-end text-xs text-muted-foreground tabular-nums">
              {number.format(image.source.width)} ×{" "}
              {number.format(image.source.height)} px
            </bdi>
          </ToolPanelCardContent>
        </ToolPanelCard>
      ) : null}
    </div>
  )
}
