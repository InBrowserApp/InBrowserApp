import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Eraser, Undo2 } from "@workspace/ui/icons"
import { addPoint, measure, units } from "@workspace/ui/lib/planar-measurement"
import { DrawingView } from "./drawing-view"
import type { Mode, Point } from "@workspace/ui/lib/planar-measurement"
import type English from "./messages/en.json"
import type { CadDrawing } from "./worker"

const modes: Mode[] = ["distance", "area"]

export function Measurement({
  drawing,
  messages: m,
  lang,
}: {
  drawing: CadDrawing
  messages: typeof English
  lang: string
}) {
  const [mode, setMode] = useState<Mode>("distance")
  const [selection, setSelection] = useState<Record<Mode, Point[]>>({
    distance: [],
    area: [],
  })
  const [snap, setSnap] = useState(true)
  const [unitIndex, setUnitIndex] = useState(0)
  const unitId = useId()
  const declared = drawing.millimetersPerUnit
  const unit = units[unitIndex]!
  const points = selection[mode]
  const result = measure(
    mode,
    points,
    declared ? declared / unit.millimeters : 1
  )
  const value = result?.[mode]
  const perimeter = result?.perimeter
  const number = new Intl.NumberFormat(lang, { maximumSignificantDigits: 7 })

  function setPoints(update: (points: Point[]) => Point[]) {
    setSelection((previous) => ({
      ...previous,
      [mode]: update(previous[mode]),
    }))
  }

  function display(value: number, squared = false) {
    const label = declared
      ? `${unit.symbol}${squared ? "²" : ""}`
      : squared
        ? m.squareDrawingUnits
        : m.drawingUnits
    return `${number.format(value)} ${label}`
  }

  return (
    <div className="grid min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label={m.mode} className="flex flex-wrap gap-2">
          {modes.map((option) => (
            <Button
              key={option}
              type="button"
              className="min-h-11"
              variant={mode === option ? "default" : "outline"}
              aria-pressed={mode === option}
              onClick={() => setMode(option)}
            >
              {m[option]}
            </Button>
          ))}
        </div>
        <dl
          aria-live="polite"
          className="order-last flex basis-full flex-wrap gap-x-5 gap-y-1 rounded-lg border px-3 py-2 sm:order-none sm:basis-auto"
        >
          <div>
            <dt className="text-sm text-muted-foreground">{m[mode]}</dt>
            <dd className="text-lg font-semibold tabular-nums">
              {value === undefined ? (
                "—"
              ) : (
                <bdi>{display(value, mode === "area")}</bdi>
              )}
            </dd>
          </div>
          {mode === "area" && (
            <div>
              <dt className="text-sm text-muted-foreground">{m.perimeter}</dt>
              <dd className="text-lg font-semibold tabular-nums">
                {perimeter === undefined ? (
                  "—"
                ) : (
                  <bdi>{display(perimeter)}</bdi>
                )}
              </dd>
            </div>
          )}
        </dl>
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={snap}
            className="size-4 accent-primary"
            onChange={(event) => setSnap(event.currentTarget.checked)}
          />
          {m.snap}
        </label>
      </div>
      <DrawingView
        drawing={drawing}
        messages={m}
        mode={mode}
        points={points}
        snap={snap}
        onPoint={(point) =>
          setPoints((current) => addPoint(mode, current, point))
        }
      />
      <p className="text-sm text-muted-foreground">
        {mode === "distance" ? m.distanceHint : m.areaHint}
      </p>
      <div className="flex flex-wrap items-end justify-between gap-3 rounded-xl border p-4">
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
        {declared && (
          <div className="grid min-w-0 gap-1">
            <label htmlFor={unitId} className="text-sm font-medium">
              {m.units}
            </label>
            <select
              id={unitId}
              value={unitIndex}
              onChange={(event) =>
                setUnitIndex(Number(event.currentTarget.value))
              }
              className="h-11 min-w-0 rounded-lg border bg-background px-3 text-sm"
            >
              {units.map(({ symbol, label }, index) => (
                <option key={symbol} value={index}>
                  {m[label]}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  )
}
