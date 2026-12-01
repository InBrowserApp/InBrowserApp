import { useId, useRef, useState } from "react"
import { MeasurementViewport } from "@workspace/ui/components/tool/measurement-viewport"
import { Button } from "@workspace/ui/components/ui/button"
import { Eraser, Ruler, ScanLine, Square, Undo2 } from "@workspace/ui/icons"
import {
  addPoint,
  distanceBetween,
  measure,
  units,
} from "@workspace/ui/lib/planar-measurement"
import { CalibrationForm } from "./calibration-form"
import { UnitSelect } from "./unit-select"
import type { Mode, Point } from "@workspace/ui/lib/planar-measurement"
import type { CalibrationDraft } from "./calibration-form"
import type { Calibration } from "./core/calibrate"
import type English from "./messages/en.json"

export type SheetState = {
  calibration?: Calibration
  mode: Mode
  points: Record<Mode, Point[]>
  unitIndex: number
}

export const emptySheet: SheetState = {
  mode: "distance",
  points: { distance: [], area: [] },
  unitIndex: 2,
}

const modes: Mode[] = ["distance", "area"]

export function FloorMeasurement({
  image,
  sample,
  messages: m,
  lang,
  sheet,
  updateSheet,
}: {
  image: { url: string; width: number; height: number }
  sample: boolean
  messages: typeof English
  lang: string
  sheet: SheetState
  updateSheet: (update: (sheet: SheetState) => SheetState) => void
}) {
  const [draft, setDraft] = useState<CalibrationDraft | null>(
    sheet.calibration
      ? null
      : { points: [], length: "", unitIndex: sheet.unitIndex }
  )
  const unitsId = useId()
  const preview = useRef<SVGSVGElement>(null)
  const { width, height, url } = image
  const { calibration, mode } = sheet
  const points = draft?.points ?? sheet.points[mode]
  const unit = units[sheet.unitIndex]!
  const result =
    !draft && calibration
      ? measure(
          mode,
          points,
          calibration.millimetersPerPixel / unit.millimeters
        )
      : undefined
  const number = new Intl.NumberFormat(lang, { maximumSignificantDigits: 6 })

  function endCalibration() {
    setDraft(null)
    preview.current?.focus({ preventScroll: true })
  }

  function setPoints(update: (points: Point[]) => Point[]) {
    if (draft) {
      setDraft(
        (current) => current && { ...current, points: update(current.points) }
      )
    } else {
      updateSheet((previous) => ({
        ...previous,
        points: { ...previous.points, [mode]: update(previous.points[mode]) },
      }))
    }
  }

  function pick(point: Point, scale: number) {
    const [x, y] = point
    if (x < 0 || x > width || y < 0 || y > height) return
    if (
      draft &&
      points.length === 1 &&
      distanceBetween(points[0]!, point) * scale < 2
    )
      return
    setPoints((current) => addPoint(draft ? "distance" : mode, current, point))
  }

  function display(value: number | undefined, squared = false) {
    if (value === undefined) return "—"
    return (
      <bdi>
        {number.format(value)} {unit.symbol}
        {squared ? "²" : ""}
      </bdi>
    )
  }

  return (
    <div className="grid min-w-0 gap-3">
      {draft ? (
        <div className="grid gap-1">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <ScanLine className="size-4 shrink-0" aria-hidden="true" />
            {m.calibrate}
          </p>
          <p aria-live="polite" className="text-sm">
            {[m.firstPoint, m.secondPoint, m.enterLength][points.length]}
          </p>
          {sample && (
            <p className="text-sm text-muted-foreground">{m.sampleHint}</p>
          )}
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-1">
            <p role="status" className="flex items-center gap-2 text-sm">
              <ScanLine
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              {m.calibrated}
            </p>
            <Button
              type="button"
              variant="ghost"
              className="min-h-11"
              onClick={() => {
                setDraft({ points: [], length: "", unitIndex: sheet.unitIndex })
                preview.current?.focus({ preventScroll: true })
              }}
            >
              {m.recalibrate}
            </Button>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div
              role="group"
              aria-label={m.mode}
              className="flex flex-wrap gap-2"
            >
              {modes.map((option) => (
                <Button
                  key={option}
                  type="button"
                  className="min-h-11"
                  variant={mode === option ? "default" : "outline"}
                  aria-pressed={mode === option}
                  onClick={() =>
                    updateSheet((previous) => ({ ...previous, mode: option }))
                  }
                >
                  {option === "distance" ? (
                    <Ruler data-icon="inline-start" aria-hidden="true" />
                  ) : (
                    <Square data-icon="inline-start" aria-hidden="true" />
                  )}
                  {m[option]}
                </Button>
              ))}
            </div>
            <div className="grid min-w-0 gap-1">
              <label htmlFor={unitsId} className="text-sm font-medium">
                {m.units}
              </label>
              <UnitSelect
                id={unitsId}
                messages={m}
                value={sheet.unitIndex}
                onChange={(unitIndex) =>
                  updateSheet((previous) => ({ ...previous, unitIndex }))
                }
              />
            </div>
            <dl
              aria-live="polite"
              className="flex flex-wrap gap-x-5 gap-y-1 rounded-lg border px-3 py-2"
            >
              <div>
                <dt className="text-sm text-muted-foreground">{m[mode]}</dt>
                <dd className="text-lg font-semibold tabular-nums">
                  {display(result?.[mode], mode === "area")}
                </dd>
              </div>
              {mode === "area" && (
                <div>
                  <dt className="text-sm text-muted-foreground">
                    {m.perimeter}
                  </dt>
                  <dd className="text-lg font-semibold tabular-nums">
                    {display(result?.perimeter)}
                  </dd>
                </div>
              )}
            </dl>
          </div>
          <p className="text-sm text-muted-foreground">
            {mode === "area" ? m.areaHint : m.distanceHint}
          </p>
        </>
      )}
      <MeasurementViewport
        labels={m}
        viewBox={[0, 0, width, height]}
        artwork={
          <image href={url} width={width} height={height} aria-hidden="true" />
        }
        overlay={
          !draft &&
          calibration && (
            <line
              x1={calibration.from[0]}
              y1={calibration.from[1]}
              x2={calibration.to[0]}
              y2={calibration.to[1]}
              stroke="#0e7490"
              strokeWidth={2}
              pathLength={100}
              strokeDasharray="8 84 8"
              vectorEffect="non-scaling-stroke"
              aria-hidden="true"
            />
          )
        }
        points={points}
        previewRef={preview}
        closed={!draft && mode === "area" && points.length >= 3}
        onPoint={pick}
      />
      {draft && (
        <CalibrationForm
          draft={draft}
          messages={m}
          onChange={setDraft}
          onSave={(calibration, unitIndex) => {
            updateSheet((previous) => ({
              ...previous,
              calibration,
              unitIndex,
              points: emptySheet.points,
            }))
            endCalibration()
          }}
          onCancel={calibration ? endCalibration : undefined}
        />
      )}
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          disabled={!points.length}
          onClick={() => setPoints((current) => current.slice(0, -1))}
        >
          <Undo2 data-icon="inline-start" aria-hidden="true" />
          {m.undo}
        </Button>
        <Button
          type="button"
          variant="outline"
          className="min-h-11"
          disabled={!points.length}
          onClick={() => setPoints(() => [])}
        >
          <Eraser data-icon="inline-start" aria-hidden="true" />
          {m.clear}
        </Button>
      </div>
    </div>
  )
}
