import { useEffect, useId, useMemo, useState } from "react"
import { useGcodePreview } from "@chestnutlabs/gcode-preview-react"
import { MoveKind } from "@chestnutlabs/toolpath-core"
import { Button } from "@workspace/ui/components/ui/button"
import { Box, Layers, Maximize2, Square } from "@workspace/ui/icons"

import type Messages from "./messages/en.json"

export default function Preview({
  file,
  messages,
  lang,
}: {
  file: File
  messages: typeof Messages
  lang: string
}) {
  const preview = useGcodePreview({
    renderer: {
      progressivePreview: "hold",
      interactionQuality: "auto",
      theme: { gridColor: 0x64748b, gridOpacity: 0.22 },
    },
  })
  const { controls, state } = preview
  const [hasExtrusion, setHasExtrusion] = useState<boolean>()
  const [layer, setLayer] = useState<number>()
  const [onlyCurrent, setOnlyCurrent] = useState(false)
  const [travel, setTravel] = useState(false)
  const layerId = useId()
  const numbers = useMemo(() => new Intl.NumberFormat(lang), [lang])

  useEffect(() => {
    let active = true
    preview.controls.setBuildVolumeCage(false)
    for (const kind of ["travel", "wipe", "cut"] as const) {
      preview.controls.setKindVisible(kind, false)
    }
    void preview.parse(file).then((outcome) => {
      if (!active || !outcome.ok) return
      const { segments } = outcome.result.ir
      setHasExtrusion(
        segments.kind.some((kind) => (kind & MoveKind.Extrude) !== 0)
      )
    })
    return () => {
      active = false
    }
  }, [file, preview])

  const count = state.summary?.layers ?? 0
  const current = layer ?? count - 1
  const error = state.error
    ? state.error.code === "E_RENDERER_LOAD"
      ? messages.displayError
      : messages.readError
    : hasExtrusion === false || (hasExtrusion && !count)
      ? messages.emptyFile
      : ""
  const ready = !error && hasExtrusion === true && count > 0
  const layerCount = messages.layerCount
    .replace("{layer}", `\u2068${numbers.format(current + 1)}\u2069`)
    .replace("{total}", `\u2068${numbers.format(count)}\u2069`)

  function updateLayer(value: number, single: boolean) {
    controls.setLayerRange(single ? value : 0, value)
    setLayer(value)
    setOnlyCurrent(single)
  }

  function changeView(view: "top" | "iso") {
    controls.setCameraMode(view === "top" ? "orthographic" : "perspective")
    controls.setView(view)
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      {ready && (
        <div className="flex flex-wrap gap-2 border-b p-3">
          <Button
            className="min-h-11 sm:min-h-0"
            type="button"
            variant="outline"
            onClick={() => changeView("iso")}
          >
            <Box aria-hidden="true" /> {messages.orbitView}
          </Button>
          <Button
            className="min-h-11 sm:min-h-0"
            type="button"
            variant="outline"
            onClick={() => changeView("top")}
          >
            <Square aria-hidden="true" /> {messages.topView}
          </Button>
          <Button
            className="min-h-11 sm:min-h-0"
            type="button"
            variant="outline"
            onClick={() => controls.frame()}
          >
            <Maximize2 aria-hidden="true" /> {messages.fitView}
          </Button>
        </div>
      )}
      <div
        className={
          error ? "relative h-24" : "relative h-72 bg-muted/40 sm:h-[28rem]"
        }
      >
        <canvas
          ref={preview.canvasRef}
          className="block size-full touch-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          tabIndex={ready ? 0 : -1}
          aria-hidden={ready ? undefined : true}
          aria-label={messages.preview}
          style={{ visibility: ready ? "visible" : "hidden" }}
        />
        <div
          className="pointer-events-none absolute inset-0 grid place-items-center px-4 text-center text-sm text-muted-foreground"
          role="status"
        >
          {error || (ready ? "" : messages.loading)}
        </div>
      </div>
      {ready && (
        <div className="grid gap-2 border-t p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <label
              className="flex items-center gap-2 font-medium"
              htmlFor={layerId}
            >
              <Layers className="size-4" aria-hidden="true" /> {messages.layer}
            </label>
            <span className="text-muted-foreground tabular-nums">
              {layerCount}
            </span>
          </div>
          <input
            id={layerId}
            className="h-8 w-full accent-primary disabled:opacity-50"
            type="range"
            max={count - 1}
            value={current}
            aria-valuetext={layerCount}
            disabled={count < 2}
            onChange={(event) =>
              updateLayer(event.currentTarget.valueAsNumber, onlyCurrent)
            }
          />
          <div className="flex flex-wrap gap-x-5 text-sm">
            <label className="flex min-h-11 items-center gap-2 sm:min-h-8">
              <input
                className="size-4 shrink-0 accent-primary"
                type="checkbox"
                checked={onlyCurrent}
                onChange={(event) =>
                  updateLayer(current, event.currentTarget.checked)
                }
              />
              {messages.onlyCurrent}
            </label>
            <label className="flex min-h-11 items-center gap-2 sm:min-h-8">
              <input
                className="size-4 shrink-0 accent-primary"
                type="checkbox"
                checked={travel}
                onChange={(event) => {
                  const checked = event.currentTarget.checked
                  controls.setKindVisible("travel", checked)
                  controls.setKindVisible("wipe", checked)
                  setTravel(checked)
                }}
              />
              {messages.travel}
            </label>
          </div>
          {state.summary?.complete === false && (
            <p className="text-sm text-muted-foreground">{messages.partial}</p>
          )}
        </div>
      )}
    </div>
  )
}
