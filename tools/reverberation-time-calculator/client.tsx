import { useState, type ReactNode } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import {
  absorptionCoefficients,
  convertDistance,
  dimensionsInMeters,
  estimateReverberation,
  measurement,
  type Triple,
  type Unit,
} from "./core/rt60"
import { DecayChart } from "./decay"
import type English from "./messages/en.json"

function NumberFields({
  title,
  labels,
  values,
  onChange,
  children,
}: {
  title: string
  labels: Triple<string>
  values: Triple<string>
  onChange: (values: Triple<string>) => void
  children?: ReactNode
}) {
  return (
    <fieldset className="grid min-w-0 gap-2">
      <legend className="mb-2 text-sm font-semibold">{title}</legend>
      <div className="grid grid-cols-3 gap-2">
        {labels.map((label, index) => (
          <label
            key={label}
            className="grid min-w-0 gap-1.5 text-sm font-medium"
          >
            <span className="wrap-anywhere">{label}</span>
            <Input
              value={values[index]}
              inputMode="decimal"
              dir="ltr"
              className="h-10 min-w-0 px-2 tabular-nums"
              onChange={(event) => {
                const next: Triple<string> = [...values]
                next[index] = event.target.value
                onChange(next)
              }}
            />
          </label>
        ))}
      </div>
      {children}
    </fieldset>
  )
}

export default function ReverberationTimeCalculator({
  language,
  messages: m,
}: {
  language: string
  messages: typeof English
}) {
  const fields = new Intl.NumberFormat(language, {
    useGrouping: false,
    maximumSignificantDigits: 10,
  })
  const numbers = new Intl.NumberFormat(language, {
    useGrouping: false,
    maximumSignificantDigits: 4,
  })
  const scientific = new Intl.NumberFormat(language, {
    notation: "scientific",
    maximumSignificantDigits: 3,
  })
  const [unit, setUnit] = useState<Unit>("m")
  const [room, setRoom] = useState<Triple<string>>(() => [
    fields.format(6),
    fields.format(4),
    fields.format(2.7),
  ])
  const [absorption, setAbsorption] = useState<Triple<string>>(() => [
    fields.format(0.15),
    fields.format(0.1),
    fields.format(0.2),
  ])
  const dimensions = dimensionsInMeters(room, unit, language)
  const coefficients = absorptionCoefficients(absorption, language)
  const estimates =
    dimensions && coefficients
      ? estimateReverberation(dimensions, coefficients)
      : null

  function changeUnit(next: Unit) {
    setRoom(
      (previous) =>
        previous.map((value) => {
          const number = measurement(value, language)
          return number > 0
            ? fields.format(convertDistance(number, next))
            : value
        }) as Triple<string>
    )
    setUnit(next)
  }

  const displayScale = unit === "ft" ? convertDistance(1, "ft") : 1

  function format(value: number) {
    const magnitude = Math.abs(value)
    return (
      magnitude >= 1e5 || (magnitude > 0 && magnitude < 0.001)
        ? scientific
        : numbers
    ).format(value)
  }

  function amount(value: number, unitLabel: string) {
    return format(value) + " " + unitLabel
  }

  return (
    <div className="grid gap-5 rounded-xl border bg-card p-3 sm:p-5 md:grid-cols-[minmax(17rem,0.65fr)_minmax(0,1fr)] md:gap-7">
      <div className="grid min-w-0 content-start gap-4">
        <NumberFields
          title={m.dimensions}
          labels={[m.length, m.width, m.height]}
          values={room}
          onChange={setRoom}
        >
          <label className="flex w-fit flex-wrap items-center gap-2 text-sm font-medium">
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
          {!dimensions && (
            <p role="status" className="text-sm text-destructive">
              {m.dimensionsError}
            </p>
          )}
        </NumberFields>
        <NumberFields
          title={m.absorption}
          labels={[m.floor, m.ceiling, m.walls]}
          values={absorption}
          onChange={setAbsorption}
        >
          <p className="text-sm text-muted-foreground">{m.coefficientHint}</p>
          {!coefficients && (
            <p role="status" className="text-sm text-destructive">
              {m.absorptionError}
            </p>
          )}
        </NumberFields>
      </div>
      {estimates && (
        <section
          aria-label={m.estimates}
          className="grid min-w-0 content-start gap-4 border-t pt-4 md:border-s md:border-t-0 md:ps-6 md:pt-0"
        >
          <div className="grid gap-2">
            <h2 className="text-sm font-semibold">{m.estimates}</h2>
            <dl className="grid grid-cols-2 gap-2">
              {(["sabine", "eyring"] as const).map((model) => {
                const seconds = estimates[model]
                return (
                  <div
                    key={model}
                    className="grid min-w-0 gap-1 rounded-lg border bg-background p-2.5 sm:p-3"
                  >
                    <dt className="text-sm text-muted-foreground">
                      {m[model]}
                    </dt>
                    <dd className="text-lg font-semibold wrap-anywhere tabular-nums">
                      {Number.isFinite(seconds) ? (
                        <bdi>{amount(seconds, "s")}</bdi>
                      ) : (
                        m.noDecay
                      )}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
          <DecayChart estimates={estimates} labels={m} format={format} />
          <dl className="grid grid-cols-2 gap-3 border-t pt-3 text-xs">
            <div className="grid min-w-0 gap-1">
              <dt className="text-muted-foreground">{m.volume}</dt>
              <dd className="font-medium tabular-nums">
                <bdi>
                  {amount(estimates.volume * displayScale ** 3, unit + "³")}
                </bdi>
              </dd>
            </div>
            <div className="grid min-w-0 gap-1">
              <dt className="text-muted-foreground">{m.equivalentArea}</dt>
              <dd className="font-medium tabular-nums">
                <bdi>
                  {amount(
                    estimates.equivalentArea * displayScale ** 2,
                    unit + "²"
                  )}
                </bdi>
              </dd>
            </div>
          </dl>
        </section>
      )}
    </div>
  )
}
