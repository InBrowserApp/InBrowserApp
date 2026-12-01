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
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Crop, Download, ImageIcon } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { FramingEditor } from "./components/framing"
import { PrintPanel } from "./components/print-panel"
import { SizeSelect } from "./components/size-select"
import {
  cropRect,
  INITIAL_FRAMING,
  MAX_MM,
  MIN_MM,
  PHOTO_PRESETS,
  printPixels,
  shiftFraming,
  validSize,
} from "./core/layout"
import { photoJpeg } from "./export"
import type { Messages } from "./messages"

type PhotoPreset = keyof typeof PHOTO_PRESETS | "custom"
type Photo = { name: string; source: LoadedImageSource }

export default function IdPhotoMaker({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [photo, setPhoto] = useState<Photo>()
  const [loadStatus, setLoadStatus] = useState<"idle" | "loading" | "error">(
    "idle"
  )
  const [preset, setPreset] = useState<PhotoPreset>("35x45")
  const [width, setWidth] = useState("35")
  const [height, setHeight] = useState("45")
  const [framing, setFraming] = useState(INITIAL_FRAMING)
  const [exporting, setExporting] = useState(false)
  const [exportError, setExportError] = useState(false)
  const widthId = useId()
  const heightId = useId()
  const sizeHelpId = useId()
  const latestFile = useRef<File | undefined>(undefined)

  useEffect(() => () => photo?.source.cleanup?.(), [photo])

  const number = new Intl.NumberFormat(lang)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 0,
  })
  const size =
    preset === "custom"
      ? { width: Number(width), height: Number(height) }
      : PHOTO_PRESETS[preset]
  const sizeValid = validSize(size)
  const crop =
    photo && sizeValid ? cropRect(photo.source, size, framing) : undefined
  const options = Object.entries(PHOTO_PRESETS).map(
    ([key, dimensions]) =>
      [
        key as PhotoPreset,
        <bdo key={key} dir="ltr">
          {key === "2x2"
            ? "2 × 2 in"
            : `${number.format(dimensions.width)} × ${number.format(dimensions.height)} mm`}
        </bdo>,
      ] as const
  )

  useEffect(
    () => () => {
      latestFile.current = undefined
    },
    []
  )

  async function openPhoto(file: File) {
    latestFile.current = file
    setLoadStatus("loading")
    try {
      const source = await loadImageSource(file)
      if (latestFile.current !== file) {
        source.cleanup?.()
        return
      }
      setPhoto({ name: file.name, source })
      setFraming(INITIAL_FRAMING)
      setExportError(false)
      setLoadStatus("idle")
    } catch {
      if (latestFile.current === file) setLoadStatus("error")
    }
  }

  async function download(create: () => Promise<Blob>, filename: string) {
    setExporting(true)
    setExportError(false)
    try {
      downloadBlob(await create(), filename)
    } catch {
      setExportError(true)
    } finally {
      setExporting(false)
    }
  }

  const filename = photo?.name.replace(/\.[^.]+$/, "") || "photo"

  return (
    <div className="grid gap-4">
      <FileDropPicker
        name={photo?.name ?? ""}
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        formats="JPG · PNG · WebP"
        icon={ImageIcon}
        labels={m}
        onFile={(file) => void openPhoto(file)}
      />
      {loadStatus === "loading" && (
        <p role="status" className="text-sm text-muted-foreground">
          {m.loadingPhoto}
        </p>
      )}
      {loadStatus === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {m.loadError}
        </p>
      )}
      {photo && (
        <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <ToolPanelCard>
            <ToolPanelCardContent className="gap-4">
              <h2 className="flex items-center gap-2 font-semibold">
                <Crop
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                {m.framing}
              </h2>
              <SizeSelect
                label={m.photoSize}
                value={preset}
                onChange={setPreset}
                options={[...options, ["custom", m.customSize]]}
              />
              {preset === "custom" && (
                <div className="grid gap-2">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="grid gap-2">
                      <Label htmlFor={widthId}>{m.width}</Label>
                      <Input
                        id={widthId}
                        type="number"
                        min={MIN_MM}
                        max={MAX_MM}
                        step="any"
                        value={width}
                        aria-describedby={sizeHelpId}
                        onChange={(event) =>
                          setWidth(event.currentTarget.value)
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor={heightId}>{m.height}</Label>
                      <Input
                        id={heightId}
                        type="number"
                        min={MIN_MM}
                        max={MAX_MM}
                        step="any"
                        value={height}
                        aria-describedby={sizeHelpId}
                        onChange={(event) =>
                          setHeight(event.currentTarget.value)
                        }
                      />
                    </div>
                  </div>
                  <p id={sizeHelpId} className="text-sm text-muted-foreground">
                    {m.sizeHelp}
                  </p>
                </div>
              )}
              {crop && (
                <>
                  <FramingEditor
                    source={photo.source}
                    crop={crop}
                    zoom={framing.zoom}
                    messages={m}
                    onShift={(x, y) =>
                      setFraming((previous) =>
                        shiftFraming(photo.source, size, previous, x, y)
                      )
                    }
                    onZoom={(zoom) =>
                      setFraming((previous) => ({ ...previous, zoom }))
                    }
                    onReset={() => setFraming(INITIAL_FRAMING)}
                    zoomText={percent.format(framing.zoom)}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <bdo
                      dir="ltr"
                      className="text-sm text-muted-foreground tabular-nums"
                    >
                      {number.format(printPixels(size.width))} ×{" "}
                      {number.format(printPixels(size.height))} px
                    </bdo>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={exporting}
                      onClick={() =>
                        void download(
                          () => photoJpeg(photo.source, crop, size),
                          `${filename}-id-photo.jpg`
                        )
                      }
                      className="h-auto min-h-11 max-w-full whitespace-normal sm:min-h-9"
                    >
                      <Download aria-hidden="true" /> {m.downloadJpg}
                    </Button>
                  </div>
                </>
              )}
            </ToolPanelCardContent>
          </ToolPanelCard>
          <PrintPanel
            crop={crop}
            source={photo.source}
            photoSize={size}
            filename={filename}
            messages={m}
            exporting={exporting}
            formatCount={(count) => number.format(count)}
            onDownload={download}
          />
        </div>
      )}
      {exportError && (
        <p role="alert" className="text-sm text-destructive">
          {m.exportError}
        </p>
      )}
    </div>
  )
}
