import { useId, useState } from "react"
import { MeasurementViewport } from "@workspace/ui/components/tool/measurement-viewport"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Eraser, Ruler, ScanLine, Undo2 } from "@workspace/ui/icons"
import {
  addPoint,
  distanceBetween,
  measure,
  units,
} from "@workspace/ui/lib/planar-measurement"
import { calibrate } from "./core/calibrate"
import { UnitSelect } from "./unit-select"
import type { Mode, Point } from "@workspace/ui/lib/planar-measurement"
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
  const [draft, setDraft] = useState<Point[] | null>(
    sheet.calibration ? null : []
  )
  const [length, setLength] = useState("")
  const [referenceUnit, setReferenceUnit] = useState(sheet.unitIndex)
  const lengthId = useId()
  const unitsId = useId()
  const { width, height, url } = image
  const { calibration, mode } = sheet
  const points = draft ?? sheet.points[mode]
  const unit = units[sheet.unitIndex]!
  const nextCalibration =
    draft && calibrate(draft, Number(length), units[referenceUnit]!.millimeters)
  const result = calibration
    ? measure(mode, points, calibration.millimetersPerPixel / unit.millimeters)
    : undefined
  const number = new Intl.NumberFormat(lang, { maximumSignificantDigits: 6 })
  const prompt = draft
    ? [m.firstPoint, m.secondPoint, m.enterLength][draft.length]
    : mode === "area"
      ? m.areaHint
      : m.distanceHint

  function setPoints(update: (points: Point[]) => Point[]) {
    if (draft) {
      setDraft(update(draft))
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
    if (draft?.length === 1 && distanceBetween(draft[0]!, point) * scale < 2)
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
        <form
          noValidate
          className="grid gap-3 rounded-xl border bg-muted/20 p-3"
          onSubmit={(event) => {
            event.preventDefault()
            if (!nextCalibration) return
            updateSheet((previous) => ({
              ...previous,
              calibration: nextCalibration,
              unitIndex: referenceUnit,
            }))
            setDraft(null)
          }}
        >
          <p className="flex items-center gap-2 text-sm font-semibold">
            <ScanLine className="size-4 shrink-0" aria-hidden="true" />
            {m.calibrate}
          </p>
          <div className="grid gap-1">
            <p aria-live="polite" className="text-sm">
              {prompt}
            </p>
            {sample && (
              <p className="text-sm text-muted-foreground">{m.sampleHint}</p>
            )}
          </div>
          <div className="flex flex-wrap items-end gap-2">
            <div className="grid min-w-0 gap-1">
              <label htmlFor={lengthId} className="text-sm font-medium">
                {m.reference}
              </label>
              <Input
                id={lengthId}
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                className="h-11 w-28"
                placeholder={m.referencePlaceholder}
                value={length}
                onChange={(event) => setLength(event.currentTarget.value)}
              />
            </div>
            <UnitSelect
              label={m.referenceUnit}
              messages={m}
              value={referenceUnit}
              onChange={setReferenceUnit}
            />
            <Button
              type="submit"
              className="min-h-11"
              disabled={!nextCalibration}
            >
              {m.calibrate}
            </Button>
            {calibration && (
              <Button
                type="button"
                variant="ghost"
                className="min-h-11"
                onClick={() => setDraft(null)}
              >
                {m.cancel}
              </Button>
            )}
          </div>
        </form>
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
                setLength("")
                setReferenceUnit(sheet.unitIndex)
                setDraft([])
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
                  {option === "distance" && (
                    <Ruler data-icon="inline-start" aria-hidden="true" />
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
          <p className="text-sm text-muted-foreground">{prompt}</p>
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
              strokeDasharray="5 4"
              vectorEffect="non-scaling-stroke"
              aria-hidden="true"
            />
          )
        }
        points={points}
        closed={!draft && mode === "area" && points.length >= 3}
        onPoint={pick}
      />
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
