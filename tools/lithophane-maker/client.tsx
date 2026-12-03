import { useEffect, useId, useRef, useState } from "react"
import { parseNumber } from "@workspace/localized-number"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, FileImage } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"

import { NumberField } from "./number-field"
import { drawBacklight, readPhoto } from "./photo"
import type englishMessages from "./messages/en.json"
import sampleUrl from "./moon-mosaic.webp?url"
import type { BuildRequest } from "./worker"

type Messages = typeof englishMessages
type Photo = Awaited<ReturnType<typeof readPhoto>> & {
  name: string
  sample: boolean
}
type Axis = "width" | "height"
const defaultMinimum = 0.8
const defaultMaximum = 3

function positiveFloat(value: number) {
  const float = Math.fround(value)
  return float > 0 && Number.isFinite(float)
}

function measurement(raw: string, lang: string) {
  const result = parseNumber(raw, lang)
  return result.kind === "valid" ? result.value : NaN
}

export default function LithophaneMaker({
  messages,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 5,
  })

  const [photo, setPhoto] = useState<Photo>()
  const [status, setStatus] = useState<"idle" | "opening" | "error">("idle")
  const [exportStatus, setExportStatus] = useState<
    "idle" | "working" | "error"
  >("idle")
  const [size, setSize] = useState<{ axis: Axis; value: string }>()
  const [minimum, setMinimum] = useState(() => format.format(defaultMinimum))
  const [maximum, setMaximum] = useState(() => format.format(defaultMaximum))
  const openRequest = useRef(0)
  const canvas = useRef<HTMLCanvasElement>(null)
  const sizeErrorId = useId()
  const thicknessErrorId = useId()
  const { run, cancel } = useWorkerTask<BuildRequest, Blob>(
    () =>
      new Worker(new URL("./worker.ts", import.meta.url), { type: "module" })
  )

  const distance = measurement(size?.value ?? "", lang)
  const ratio = photo?.ratio ?? 1
  const width = size?.axis === "height" ? distance * ratio : distance
  const height = size?.axis === "height" ? distance : distance / ratio
  const thin = measurement(minimum, lang)
  const thick = measurement(maximum, lang)
  const sized = positiveFloat(width) && positiveFloat(height)
  const thicknessValid =
    positiveFloat(thin) && positiveFloat(thick) && thin < thick
  const building = exportStatus === "working"
  const canExport = sized && thicknessValid && !building && status !== "opening"

  useEffect(() => {
    if (photo && canvas.current) {
      drawBacklight(
        canvas.current,
        photo.grid,
        thicknessValid ? thin : defaultMinimum,
        thicknessValid ? thick : defaultMaximum
      )
    }
  }, [photo, thin, thick, thicknessValid])

  async function open(
    name: string,
    input: Blob | Promise<Blob>,
    sample = false
  ) {
    const id = ++openRequest.current
    cancel()
    setExportStatus("idle")
    setStatus("opening")
    try {
      const opened = await readPhoto(await input)
      if (id !== openRequest.current) return
      setPhoto({ ...opened, name, sample })
      setSize(
        (current) =>
          current ?? {
            axis: opened.ratio < 1 ? "height" : "width",
            value: format.format(100),
          }
      )
      setStatus("idle")
    } catch {
      if (id === openRequest.current) setStatus("error")
    }
  }

  function download() {
    if (!photo || !canExport) return
    setExportStatus("working")
    run(
      {
        grid: photo.grid,
        panel: { width, height, minimum: thin, maximum: thick },
      },
      (blob) => {
        downloadBlob(
          blob,
          `${photo.name.replace(/\.[^.]+$/, "")}-lithophane.stl`
        )
        setExportStatus("idle")
      },
      () => setExportStatus("error")
    )
  }

  function sizeValue(axis: Axis, value: number) {
    if (!size) return ""
    if (size.axis === axis) return size.value
    return sized ? format.format(value) : ""
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <FileDropPicker
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        formats="JPG · PNG · WebP"
        name={photo?.name ?? ""}
        icon={FileImage}
        compactName
        labels={{
          chooseFile: messages.choosePhoto,
          changeFile: messages.replacePhoto,
          dropHint: messages.dropPhoto,
        }}
        onFile={(file) => void open(file.name, file)}
        example={{
          label: messages.trySample,
          onClick: () =>
            void open(
              "moon-mosaic.webp",
              fetch(sampleUrl).then((response) => response.blob()),
              true
            ),
        }}
      />
      {status === "opening" && (
        <p role="status" className="text-sm text-muted-foreground">
          {messages.opening}
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          {messages.photoError}
        </p>
      )}
      {photo && (
        <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.58fr)]">
          <ToolPanelCard>
            <ToolPanelCardContent className="gap-3">
              <div>
                <h2 className="font-semibold">{messages.preview}</h2>
                {photo.sample && (
                  <p className="text-sm text-muted-foreground">
                    {messages.sample} ·{" "}
                    <a
                      className="underline underline-offset-2"
                      href="https://science.nasa.gov/resource/moon-mosaic/"
                    >
                      NASA
                    </a>
                  </p>
                )}
              </div>
              <div className="grid min-h-48 place-items-center rounded-md bg-zinc-950 p-4 sm:min-h-72 sm:p-6">
                <canvas
                  ref={canvas}
                  role="img"
                  aria-label={messages.preview}
                  className="block max-h-56 max-w-full rounded-xs object-contain sm:max-h-[25rem]"
                  style={{ aspectRatio: photo.ratio }}
                />
              </div>
              <p className="text-sm text-muted-foreground">
                {messages.previewHint}
              </p>
            </ToolPanelCardContent>
          </ToolPanelCard>

          <ToolPanelCard>
            <ToolPanelCardContent className="gap-5">
              <fieldset
                disabled={building}
                className="flex min-w-0 flex-col gap-2"
              >
                <legend className="mb-2 font-semibold">{messages.size}</legend>
                <div className="grid grid-cols-2 gap-3">
                  <NumberField
                    label={messages.width}
                    value={sizeValue("width", width)}
                    errorId={sized ? undefined : sizeErrorId}
                    onChange={(value) => setSize({ axis: "width", value })}
                  />
                  <NumberField
                    label={messages.height}
                    value={sizeValue("height", height)}
                    errorId={sized ? undefined : sizeErrorId}
                    onChange={(value) => setSize({ axis: "height", value })}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  {messages.proportions}
                </p>
                {!sized && (
                  <p id={sizeErrorId} className="text-sm text-destructive">
                    {messages.sizeError}
                  </p>
                )}
              </fieldset>
              <fieldset
                disabled={building}
                className="flex min-w-0 flex-col gap-2"
              >
                <legend className="mb-2 font-semibold">
                  {messages.thickness}
                </legend>
                <div className="grid grid-cols-2 gap-3">
                  <NumberField
                    label={messages.minThickness}
                    value={minimum}
                    errorId={thicknessValid ? undefined : thicknessErrorId}
                    onChange={setMinimum}
                  />
                  <NumberField
                    label={messages.maxThickness}
                    value={maximum}
                    errorId={thicknessValid ? undefined : thicknessErrorId}
                    onChange={setMaximum}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  {messages.thicknessHint}
                </p>
                {!thicknessValid && (
                  <p id={thicknessErrorId} className="text-sm text-destructive">
                    {messages.thicknessError}
                  </p>
                )}
              </fieldset>
              <Button
                type="button"
                onClick={download}
                disabled={!canExport}
                aria-busy={building}
                className="min-h-11"
              >
                {!building && <Download aria-hidden="true" />}
                {building ? messages.building : messages.download}
              </Button>
              {exportStatus === "error" && (
                <p role="alert" className="text-sm text-destructive">
                  {messages.exportError}
                </p>
              )}
            </ToolPanelCardContent>
          </ToolPanelCard>
        </div>
      )}
    </div>
  )
}
