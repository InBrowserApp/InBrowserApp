import { useEffect, useId, useMemo, useRef, useState } from "react"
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
      frameContent: "object",
      theme: {
        background: { top: 0x162031, bottom: 0x273346 },
        gridColor: 0x74869a,
        gridOpacity: 0.3,
      },
      colorMode: {
        mode: "moveKind",
        cut: [0.1, 0.52, 0.86],
        travel: [1, 0.54, 0.17],
        fallback: [1, 0.54, 0.17],
      },
    },
  })
  const { controls, state } = preview
  const [hasExtrusion, setHasExtrusion] = useState<boolean>()
  const [canShowTravel, setCanShowTravel] = useState<boolean>()
  const [layer, setLayer] = useState<number>()
  const [onlyCurrent, setOnlyCurrent] = useState(false)
  const [travel, setTravel] = useState(false)
  const layerId = useId()
  const firstControl = useRef<HTMLButtonElement>(null)
  const numbers = useMemo(() => new Intl.NumberFormat(lang), [lang])

  useEffect(() => {
    let active = true
    const unsubscribe = preview.onEvent((event) => {
      if (event.type === "buildComplete") {
        setCanShowTravel(event.decimationApplied === 1)
      }
    })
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
      unsubscribe()
    }
  }, [file, preview])

  const count = state.summary?.layers ?? 0
  const layersUnavailable = state.summary?.capabilities.layers === "unavailable"
  const canSelectLayer = !layersUnavailable && count > 1
  const current = layer ?? count - 1
  const error = state.error
    ? state.error.code === "E_RENDERER_LOAD"
      ? messages.displayError
      : messages.readError
    : hasExtrusion === false || (hasExtrusion && !count)
      ? messages.emptyFile
      : ""
  const ready = !error && hasExtrusion === true && canShowTravel !== undefined
  const layerCount = messages.layerCount
    .replace("{layer}", `\u2068${numbers.format(current + 1)}\u2069`)
    .replace("{total}", `\u2068${numbers.format(count)}\u2069`)

  useEffect(() => {
    if (ready && document.activeElement === document.body) {
      firstControl.current?.focus({ preventScroll: true })
    }
  }, [ready])

  function updateLayer(value: number, single: boolean) {
    controls.setLayerRange(single ? value : 0, value)
    setLayer(value)
    setOnlyCurrent(single)
  }

  function changeView(view: "top" | "iso") {
    controls.setCameraMode(view === "top" ? "orthographic" : "perspective")
    controls.setView(view)
  }

  function fitView() {
    const isTopView = controls.getCameraState()?.cameraMode === "orthographic"
    controls.frame()
    if (isTopView) controls.setView("top")
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      {ready && (
        <div className="flex flex-wrap gap-2 border-b p-3">
          <Button
            ref={firstControl}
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
            onClick={fitView}
          >
            <Maximize2 aria-hidden="true" /> {messages.fitView}
          </Button>
        </div>
      )}
      <div
        className={
          error ? "relative h-24" : "relative h-72 bg-muted/40 sm:h-[26rem]"
        }
      >
        <canvas
          ref={preview.canvasRef}
          className="block size-full touch-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
          tabIndex={ready ? 0 : -1}
          aria-hidden={ready ? undefined : true}
          aria-label={messages.preview}
          aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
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
          {canSelectLayer && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <label
                  className="flex items-center gap-2 font-medium"
                  htmlFor={layerId}
                >
                  <Layers className="size-4" aria-hidden="true" />{" "}
                  {messages.layer}
                </label>
                <span className="text-muted-foreground tabular-nums">
                  {layerCount}
                </span>
              </div>
              <input
                id={layerId}
                className="h-8 w-full accent-primary"
                type="range"
                max={count - 1}
                value={current}
                aria-valuetext={layerCount}
                onChange={(event) =>
                  updateLayer(event.currentTarget.valueAsNumber, onlyCurrent)
                }
              />
            </>
          )}
          <div className="flex flex-wrap gap-x-5 text-sm">
            {canSelectLayer && (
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
            )}
            {canShowTravel && (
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
            )}
          </div>
          {layersUnavailable && (
            <p className="text-sm text-muted-foreground">
              {messages.layersUnavailable}
            </p>
          )}
          {(state.summary?.complete === false || state.disclosure) && (
            <p className="text-sm text-muted-foreground">{messages.partial}</p>
          )}
        </div>
      )}
    </div>
  )
}
