import { Button } from "@workspace/ui/components/ui/button"
import { RotateCcw } from "@workspace/ui/icons"
import { useId, useState } from "react"

import { QuantityField } from "./components/quantity-field"
import { ResponseChart } from "./components/response-chart"
import { Schematic } from "./components/schematic"
import { probeRatio, ratioPosition } from "./core/plot"
import {
  componentFields,
  formatFrequency,
  frequencyQuantity,
  frequencyUnits,
  readQuantity,
} from "./core/quantities"
import type { Quantity } from "./core/quantities"
import {
  createCircuit,
  filters,
  isRlc,
  outputComponent,
  responseAt,
} from "./core/response"
import type { Filter } from "./core/response"
import type english from "./messages/en.json"

type Messages = typeof english

const defaults = {
  resistance: { raw: "1", unit: "kΩ" },
  capacitance: { raw: "100", unit: "nF" },
  inductance: { raw: "100", unit: "mH" },
} satisfies Record<string, Quantity>

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs wrap-anywhere text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-mono text-sm font-medium wrap-anywhere tabular-nums">
        <bdi>{value}</bdi>
      </dd>
    </div>
  )
}

export default function Client({
  messages,
  locale,
}: {
  messages: Messages
  locale: string
}) {
  const [filter, setFilter] = useState<Filter>("rcLow")
  const [components, setComponents] =
    useState<Record<keyof typeof defaults, Quantity>>(defaults)
  const [probe, setProbe] = useState<Quantity | null>(null)
  const id = useId()
  const series = isRlc(filter)
  const resistance = readQuantity(components.resistance, locale)
  const capacitance = readQuantity(components.capacitance, locale)
  const inductance = series ? readQuantity(components.inductance, locale) : 0
  const invalid = [resistance, capacitance, inductance].some(Number.isNaN)
  const circuit = invalid
    ? null
    : createCircuit(filter, resistance, capacitance, inductance)
  const probeHz = probe ? readQuantity(probe, locale) : NaN
  const ratio = circuit && probe ? probeHz / circuit.corner : 1
  const reading = circuit
    ? responseAt(
        circuit,
        ratio,
        probe ? Math.log10(probeHz) - Math.log10(circuit.corner) : 0
      )
    : null
  const marker = ratioPosition(ratio)
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 })
  const formatReading = (value: number) =>
    number.format(Math.abs(value) < 0.005 ? 0 : value)
  const position = Number.isNaN(marker) ? 0.5 : Math.min(1, Math.max(0, marker))
  const outputLabel = messages.outputAcross.replace(
    "{symbol}",
    outputComponent[filter]
  )

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(270px,1fr)_minmax(0,1.8fr)]">
      <section
        className="min-w-0 rounded-xl border bg-card p-4 shadow-sm"
        aria-labelledby={`${id}-circuit`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id={`${id}-circuit`} className="text-base font-semibold">
            {messages.circuit}
          </h2>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setFilter("rcLow")
              setComponents(defaults)
              setProbe(null)
            }}
          >
            <RotateCcw aria-hidden="true" /> {messages.reset}
          </Button>
        </div>
        <label
          htmlFor={`${id}-filter`}
          className="mb-1.5 block text-sm font-medium"
        >
          {messages.filter}
        </label>
        <select
          id={`${id}-filter`}
          value={filter}
          onChange={(event) => setFilter(event.target.value as Filter)}
          className="h-9 w-full rounded-md border border-input bg-background px-2 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {filters.map((value) => (
            <option key={value} value={value}>
              {messages.filters[value]}
            </option>
          ))}
        </select>
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-4">
          {componentFields
            .slice(0, series ? 3 : 2)
            .map(({ key, symbol, units }) => (
              <QuantityField
                key={key}
                label={messages[key]}
                symbol={symbol}
                unitLabel={messages.unit.replace("{quantity}", messages[key])}
                quantity={components[key]}
                units={units}
                onChange={(quantity) =>
                  setComponents((previous) => ({
                    ...previous,
                    [key]: quantity,
                  }))
                }
              />
            ))}
        </div>
        <figure className="mt-4 rounded-lg border bg-muted/30 px-2 pb-2">
          <Schematic filter={filter} />
          <figcaption className="text-center text-xs text-muted-foreground">
            {outputLabel}
          </figcaption>
        </figure>
        {circuit && (
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t pt-3">
            <Metric
              label={series ? messages.resonance : messages.cutoff}
              value={formatFrequency(circuit.corner, locale)}
            />
            {"q" in circuit && (
              <Metric
                label={messages.qualityFactor}
                value={new Intl.NumberFormat(locale, {
                  maximumSignificantDigits: 4,
                  notation:
                    circuit.q < 0.001 || circuit.q >= 1e6
                      ? "scientific"
                      : "standard",
                }).format(circuit.q)}
              />
            )}
            {circuit.type === "rlcBand" && (
              <Metric
                label={messages.bandwidth}
                value={formatFrequency(circuit.bandwidth, locale)}
              />
            )}
          </dl>
        )}
      </section>
      <section
        className="min-w-0 rounded-xl border bg-card p-4 shadow-sm"
        aria-labelledby={`${id}-response`}
      >
        <h2 id={`${id}-response`} className="mb-4 text-base font-semibold">
          {messages.response}
        </h2>
        {circuit ? (
          <>
            <ResponseChart
              circuit={circuit}
              marker={marker}
              locale={locale}
              magnitude={messages.magnitude}
              phase={messages.phase}
              frequency={messages.frequency}
            />
            <input
              type="range"
              dir="ltr"
              min="0"
              max="1"
              step="0.0025"
              value={position}
              aria-label={messages.marker}
              aria-valuetext={formatFrequency(
                circuit.corner * probeRatio(position),
                locale
              )}
              className="ms-[4rem] me-1 block h-7 w-[calc(100%-4.25rem)] cursor-pointer accent-primary focus-visible:ring-2 focus-visible:ring-ring"
              onChange={(event) =>
                setProbe(
                  frequencyQuantity(
                    circuit.corner * probeRatio(event.target.valueAsNumber),
                    locale,
                    12
                  )
                )
              }
            />
            <div className="mt-3 grid items-end gap-3 border-t pt-3 min-[450px]:grid-cols-[minmax(0,1fr)_auto]">
              <QuantityField
                label={messages.atFrequency}
                unitLabel={messages.unit.replace(
                  "{quantity}",
                  messages.frequency
                )}
                quantity={probe ?? frequencyQuantity(circuit.corner, locale, 8)}
                units={frequencyUnits}
                onChange={setProbe}
              />
              <Button
                type="button"
                variant="outline"
                className="justify-self-start"
                onClick={() => setProbe(null)}
              >
                {series ? messages.goToResonance : messages.goToCorner}
              </Button>
            </div>
            <div className="mt-3" aria-live="polite" aria-atomic="true">
              {reading ? (
                <dl className="grid grid-cols-2 gap-3">
                  <Metric
                    label={messages.magnitude}
                    value={`${formatReading(reading.magnitude)} dB`}
                  />
                  <Metric
                    label={messages.phase}
                    value={`${formatReading(reading.phase)}°`}
                  />
                </dl>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {messages.invalidFrequency}
                </p>
              )}
            </div>
          </>
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {messages[invalid ? "invalidComponent" : "calculationRange"]}
          </p>
        )}
      </section>
    </div>
  )
}

export type { Messages }
