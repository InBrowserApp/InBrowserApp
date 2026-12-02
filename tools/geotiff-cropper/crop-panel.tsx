import { useEffect, useId, useRef, useState } from "react"
import { Alert, AlertDescription } from "@workspace/ui/components/ui/alert"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Spinner } from "@workspace/ui/components/ui/spinner"
import { Download, RotateCcw } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { cropWindow, formatBounds, worldBounds } from "./crop"
import { CropPreview } from "./preview"
import type { Messages } from "./client"
import type { Bounds } from "./crop"
import type { CropReply, Request } from "./crop.worker"
import type { Inspection } from "./inspect.worker"

const fields = ["west", "south", "east", "north"] as const

export function CropPanel({
  inspection,
  messages: m,
  lang,
}: {
  inspection: Inspection
  messages: Messages
  lang: string
}) {
  const { file, grid, crs, preview } = inspection
  const id = useId()
  const full = formatBounds(
    grid,
    worldBounds(grid, [0, 0, grid.width, grid.height])
  )
  const [values, setValues] = useState(full)
  const [status, setStatus] = useState<"cropping" | "error" | "downloaded">()
  const worker = useRef<Worker>(null)
  useEffect(() => () => worker.current?.terminate(), [])
  const selected = cropWindow(
    grid,
    values.map((value) => (value.trim() ? Number(value) : NaN)) as Bounds
  )
  const bounds = selected
    ? formatBounds(grid, worldBounds(grid, selected)).join(", ")
    : undefined
  const number = new Intl.NumberFormat(lang)
  const [sizePrefix, sizeSuffix] = m.pixels.split("{dimensions}")

  function update(values: string[]) {
    if (worker.current) return
    setStatus(undefined)
    setValues(values)
  }

  function crop() {
    if (!selected || worker.current) return
    const task = new Worker(new URL("./crop.worker.ts", import.meta.url), {
      type: "module",
    })
    worker.current = task
    setStatus("cropping")
    function finish(output: CropReply) {
      task.terminate()
      worker.current = null
      if (!output) {
        setStatus("error")
        return
      }
      const name = file.name.replace(/\.[^.]+$/, "") || "raster"
      downloadBlob(output, `${name}-cropped.tif`)
      setStatus("downloaded")
    }
    task.onmessage = ({ data }: MessageEvent<CropReply>) => finish(data)
    task.onerror = (event) => {
      event.preventDefault()
      finish(null)
    }
    task.postMessage({ file, window: selected } satisfies Request)
  }

  return (
    <div
      data-suppress-language-suggestion="true"
      className="grid min-w-0 gap-4 overflow-auto p-3 sm:p-4 lg:grid-cols-[minmax(0,3fr)_minmax(17rem,2fr)]"
    >
      <div className="min-w-0 space-y-2">
        {preview ? (
          <>
            <p className="text-sm text-muted-foreground">{m.draw}</p>
            <CropPreview
              preview={preview}
              grid={grid}
              selected={selected}
              label={m.preview}
              busy={status === "cropping"}
              onBounds={(next) => update(formatBounds(grid, next))}
            />
          </>
        ) : (
          <p className="rounded-md bg-muted p-3 text-sm text-muted-foreground">
            {m.previewUnavailable}
          </p>
        )}
      </div>
      <form
        className="min-w-0 space-y-3"
        onSubmit={(event) => {
          event.preventDefault()
          crop()
        }}
      >
        <fieldset disabled={status === "cropping"} className="space-y-2">
          <legend className="text-base font-semibold">{m.bounds}</legend>
          <p className="text-sm text-muted-foreground">
            {m.sourceCoordinates}{" "}
            <bdi className="font-medium text-foreground">
              {crs ?? m.customCrs}
            </bdi>
          </p>
          <div className="grid grid-cols-2 gap-2">
            {fields.map((key, index) => (
              <div key={key} className="min-w-0 space-y-1">
                <label
                  htmlFor={`${id}-${key}`}
                  className="block text-sm font-medium"
                >
                  {m[key]}
                </label>
                <Input
                  id={`${id}-${key}`}
                  type="number"
                  inputMode="decimal"
                  step="any"
                  dir="ltr"
                  value={values[index]}
                  className="min-w-0 tabular-nums"
                  onChange={(event) =>
                    update(
                      values.map((value, i) =>
                        i === index ? event.target.value : value
                      )
                    )
                  }
                />
              </div>
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            type="button"
            className="-ms-2"
            onClick={() => update(full)}
          >
            <RotateCcw aria-hidden="true" data-icon="inline-start" />
            {m.reset}
          </Button>
        </fieldset>
        {selected ? (
          <dl className="space-y-2 rounded-md bg-muted/60 p-3 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
              <dt className="text-muted-foreground">{m.cropSize}</dt>
              <dd className="font-medium">
                {sizePrefix}
                <bdi dir="ltr">
                  {number.format(selected[2])} × {number.format(selected[3])}
                </bdi>
                {sizeSuffix}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{m.outputBounds}</dt>
              <dd className="font-medium wrap-anywhere tabular-nums">
                <bdi dir="ltr">{bounds}</bdi>
              </dd>
            </div>
          </dl>
        ) : (
          <p className="text-sm text-muted-foreground">{m.invalidBounds}</p>
        )}
        {status === "error" && (
          <Alert variant="destructive" role="alert">
            <AlertDescription>{m.cropError}</AlertDescription>
          </Alert>
        )}
        {status === "downloaded" && (
          <p role="status" className="text-sm text-muted-foreground">
            {m.downloaded}
          </p>
        )}
        <Button
          type="submit"
          className="w-full"
          disabled={!selected || status === "cropping"}
        >
          {status === "cropping" ? (
            <Spinner aria-hidden="true" />
          ) : (
            <Download aria-hidden="true" />
          )}
          {status === "cropping" ? m.cropping : m.download}
        </Button>
      </form>
    </div>
  )
}
