import { CopyImageButton } from "@workspace/ui/components/tool/copy-image-button"
import { useEffect, useId, useRef, useState } from "react"
import {
  loadImageSource,
  type LoadedImageSource,
} from "@workspace/raster-image/browser-canvas"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/ui/select"
import {
  ScanLine,
  ImageIcon,
  Download,
  LoaderCircle,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { CornerEditor } from "./components/corner-editor"
import { ResultPreview } from "./components/result-preview"
import {
  INITIAL_QUAD,
  correctedSize,
  fitSize,
  moveCorner,
  type Corner,
  type Pixels,
  type Shape,
} from "./core/perspective"
import type { Messages } from "./messages"
import { exportImage, readPixels, type Format } from "./render"

type Source = { name: string; original: LoadedImageSource; preview: Pixels }
const ACCEPT = "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"

export default function PerspectiveCorrector({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [source, setSource] = useState<Source>()
  const [loadStatus, setLoadStatus] = useState<"idle" | "opening" | "error">(
    "idle"
  )
  const [quad, setQuad] = useState(INITIAL_QUAD)
  const [selected, setSelected] = useState<Corner>(0)
  const [shape, setShape] = useState<Shape>("auto")
  const [format, setFormat] = useState<Format>("jpg")
  const [exportStatus, setExportStatus] = useState<"idle" | "saving" | "error">(
    "idle"
  )
  const request = useRef<File | undefined>(undefined)
  const ratioId = useId()
  const formatId = useId()
  const size = source && correctedSize(quad, source.original, shape)
  const numbers = new Intl.NumberFormat(lang)

  useEffect(() => () => source?.original.cleanup?.(), [source])
  useEffect(
    () => () => {
      request.current = undefined
    },
    []
  )

  function resetCorners() {
    setQuad(INITIAL_QUAD)
    setSelected(0)
  }

  async function open(file: File) {
    request.current = file
    setLoadStatus("opening")
    let original: LoadedImageSource | undefined
    try {
      original = await loadImageSource(file)
      if (request.current !== file) {
        original.cleanup?.()
        return
      }
      const preview = readPixels(original, fitSize(original, 1080))
      setSource({ name: file.name, original, preview })
      resetCorners()
      setExportStatus((current) => (current === "error" ? "idle" : current))
      setLoadStatus("idle")
    } catch {
      original?.cleanup?.()
      if (request.current === file) setLoadStatus("error")
    }
  }

  async function download() {
    if (!source || !size) return
    setExportStatus("saving")
    try {
      const blob = await exportImage(source.original, quad, size, format)
      const name = source.name.replace(/\.[^.]+$/, "") || "image"
      downloadBlob(blob, `${name}-corrected.${format}`)
      setExportStatus("idle")
    } catch {
      setExportStatus("error")
    }
  }

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={source?.name ?? ""}
        accept={ACCEPT}
        formats="JPG · PNG · WebP"
        labels={m}
        icon={ImageIcon}
        onFile={(file) => void open(file)}
      />
      {loadStatus === "opening" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.opening}
        </p>
      )}
      {loadStatus === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {m.openError}
        </p>
      )}
      {source && size && (
        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,23rem)]">
          <ToolPanelCard>
            <ToolPanelCardContent className="gap-3">
              <h2 className="flex items-center gap-2 font-semibold">
                <ScanLine className="size-4 shrink-0" aria-hidden="true" />{" "}
                {m.corners}
              </h2>
              <CornerEditor
                input={source.preview}
                quad={quad}
                selected={selected}
                messages={m}
                onSelect={setSelected}
                onReset={resetCorners}
                onMove={(corner, point) =>
                  setQuad((previous) => moveCorner(previous, corner, point))
                }
              />
            </ToolPanelCardContent>
          </ToolPanelCard>
          <ToolPanelCard>
            <ToolPanelCardContent className="gap-4">
              <h2 className="flex items-center gap-2 font-semibold">
                <ImageIcon className="size-4 shrink-0" aria-hidden="true" />{" "}
                {m.result}
              </h2>
              <div className="grid gap-2">
                <Label htmlFor={ratioId}>{m.ratio}</Label>
                <Select
                  value={shape}
                  onValueChange={(value) => setShape(value as Shape)}
                >
                  <SelectTrigger
                    id={ratioId}
                    className="min-h-11 w-full sm:min-h-9"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">{m.auto}</SelectItem>
                    <SelectItem value="a4-portrait">
                      A4 · {m.portrait}
                    </SelectItem>
                    <SelectItem value="a4-landscape">
                      A4 · {m.landscape}
                    </SelectItem>
                    <SelectItem value="letter-portrait">
                      US Letter · {m.portrait}
                    </SelectItem>
                    <SelectItem value="letter-landscape">
                      US Letter · {m.landscape}
                    </SelectItem>
                    <SelectItem value="square">1:1</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <ResultPreview
                source={source.preview}
                quad={quad}
                originalSize={source.original}
                shape={shape}
                format={format}
              />
              <div className="flex flex-wrap items-end justify-between gap-3">
                <bdo
                  dir="ltr"
                  className="self-center text-sm text-muted-foreground tabular-nums"
                >
                  {numbers.format(size.width)} × {numbers.format(size.height)}{" "}
                  px
                </bdo>
                <div className="grid gap-2">
                  <Label htmlFor={formatId}>{m.format}</Label>
                  <Select
                    value={format}
                    onValueChange={(value) => setFormat(value as Format)}
                  >
                    <SelectTrigger
                      id={formatId}
                      className="min-h-11 sm:min-h-9"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="jpg">JPG</SelectItem>
                      <SelectItem value="png">PNG</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <CopyImageButton
                image={
                  exportStatus === "saving"
                    ? null
                    : () => exportImage(source.original, quad, size, "png")
                }
                messages={m}
              />
              <Button
                type="button"
                disabled={exportStatus === "saving"}
                onClick={() => void download()}
                className="h-auto min-h-11 whitespace-normal sm:min-h-9"
              >
                {exportStatus === "saving" ? (
                  <>
                    <LoaderCircle
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />{" "}
                    {m.exporting}
                  </>
                ) : (
                  <>
                    <Download aria-hidden="true" />{" "}
                    {m.download.replace("{format}", format.toUpperCase())}
                  </>
                )}
              </Button>
              {exportStatus === "error" && (
                <p role="alert" className="text-sm text-destructive">
                  {m.exportError}
                </p>
              )}
            </ToolPanelCardContent>
          </ToolPanelCard>
        </div>
      )}
    </div>
  )
}
