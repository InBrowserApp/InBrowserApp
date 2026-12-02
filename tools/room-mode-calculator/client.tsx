import { useId, useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import {
  axes,
  convertDimension,
  lowestModes,
  planeAxes,
  readDimension,
  readDimensions,
} from "./core/modes"
import type { Dimensions, Plane, Unit } from "./core/modes"
import { ModeList } from "./mode-list"
import { PressureMap } from "./pressure-map"
import type English from "./messages/en.json"

const planes = ["top", "front", "side"] as const

export default function RoomModeCalculator({
  language,
  messages: m,
}: {
  language: string
  messages: typeof English
}) {
  const id = useId()
  const inputNumbers = new Intl.NumberFormat(language, {
    maximumSignificantDigits: 10,
    useGrouping: false,
  })
  const [draft, setDraft] = useState<Dimensions>(() => [
    inputNumbers.format(6),
    inputNumbers.format(4),
    inputNumbers.format(2.7),
  ])
  const [unit, setUnit] = useState<Unit>("m")
  const [selectedKey, setSelectedKey] = useState("")
  const [plane, setPlane] = useState<Plane>("top")
  const [position, setPosition] = useState(50)
  const numbers = new Intl.NumberFormat(language, {
    maximumFractionDigits: 2,
    useGrouping: false,
  })
  const hz = new Intl.NumberFormat(language, {
    maximumFractionDigits: 1,
    useGrouping: false,
  })
  const frequency = (value: number) => hz.format(value) + " Hz"
  const dimensions = useMemo(
    () => readDimensions(draft, unit, language),
    [draft, unit, language]
  )
  const modes = useMemo(
    () => (dimensions ? lowestModes(dimensions) : []),
    [dimensions]
  )
  const selected =
    modes.find((mode) => mode.indices.join(",") === selectedKey) ?? modes[0]
  const normalAxis = planeAxes[plane][2]
  const meters = dimensions?.[normalAxis] ?? 0
  const distance = unit === "ft" ? convertDimension(meters, "ft") : meters
  const positionLabel = m.sliceValue
    .replace("{axis}", m[axes[normalAxis]])
    .replace(
      "{distance}",
      numbers.format((distance * position) / 100) + " " + unit
    )
    .replace("{percent}", numbers.format(position))

  function editDimension(index: number, value: string) {
    setDraft((current) => {
      const next: [...Dimensions] = [...current]
      next[index] = value
      return next
    })
  }

  function changeUnit(next: Unit) {
    function convert(value: string) {
      const amount = readDimension(value, language)
      return amount === undefined
        ? value
        : inputNumbers.format(convertDimension(amount, next))
    }
    setDraft(([length, width, height]) => [
      convert(length),
      convert(width),
      convert(height),
    ])
    setUnit(next)
  }

  return (
    <div className="grid gap-4 rounded-xl border bg-card p-3 sm:gap-5 sm:p-5">
      <div className="grid gap-3 sm:flex sm:items-end">
        <fieldset className="min-w-0 sm:max-w-lg sm:flex-1">
          <legend className="mb-2 text-sm font-semibold">{m.dimensions}</legend>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {axes.map((axis, index) => (
              <label
                key={axis}
                className="grid min-w-0 gap-1.5 text-sm font-medium"
              >
                <span className="wrap-anywhere">{m[axis]}</span>
                <Input
                  inputMode="decimal"
                  dir="ltr"
                  value={draft[index]}
                  onChange={(event) => editDimension(index, event.target.value)}
                  className="h-10 min-w-0 px-2 tabular-nums"
                />
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid w-fit gap-1.5 text-sm font-medium">
          {m.units}
          <select
            value={unit}
            onChange={(event) => changeUnit(event.target.value as Unit)}
            className="h-10 rounded-lg border bg-background px-2 text-sm focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="m">{m.meters} (m)</option>
            <option value="ft">{m.feet} (ft)</option>
          </select>
        </label>
      </div>
      {!dimensions && (
        <p role="status" className="text-sm text-destructive">
          {m.dimensionsError}
        </p>
      )}
      {dimensions && selected && (
        <div className="grid items-start gap-4 border-t pt-4 md:grid-cols-[minmax(18rem,0.75fr)_minmax(0,1fr)] md:gap-6">
          <ModeList
            modes={modes}
            selected={selected}
            labels={m}
            frequency={frequency}
            onChange={setSelectedKey}
          />
          <section aria-labelledby={id} className="grid min-w-0 gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 id={id} className="text-sm font-semibold">
                {m.map}
              </h2>
              <span className="text-xs text-muted-foreground tabular-nums">
                <bdi>{frequency(selected.frequency)}</bdi> ·{" "}
                <bdi>({selected.indices.join(", ")})</bdi>
              </span>
            </div>
            <fieldset className="min-w-0">
              <legend className="mb-1.5 text-xs font-medium">{m.plane}</legend>
              <div className="flex flex-wrap gap-1.5">
                {planes.map((view) => (
                  <Button
                    key={view}
                    type="button"
                    variant={plane === view ? "default" : "outline"}
                    aria-pressed={plane === view}
                    className="h-9"
                    onClick={() => setPlane(view)}
                  >
                    {m[view]}
                  </Button>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-1 text-xs font-medium">
              <span>{m.slice}</span>
              <span className="flex min-w-0 flex-wrap items-center gap-x-3">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={position}
                  aria-valuetext={positionLabel}
                  dir="ltr"
                  className="h-8 w-28 min-w-0 flex-1 cursor-pointer accent-sky-700 focus-visible:outline-2 focus-visible:outline-ring dark:accent-sky-300"
                  onChange={(event) => setPosition(Number(event.target.value))}
                />
                <span
                  aria-hidden="true"
                  className="text-muted-foreground tabular-nums"
                >
                  {positionLabel}
                </span>
              </span>
            </label>
            <PressureMap
              mode={selected.indices}
              dimensions={dimensions}
              plane={plane}
              position={position / 100}
              label={m.mapLabel
                .replace("{mode}", "(" + selected.indices.join(", ") + ")")
                .replace("{frequency}", frequency(selected.frequency))}
              labels={m}
            />
          </section>
        </div>
      )}
    </div>
  )
}
