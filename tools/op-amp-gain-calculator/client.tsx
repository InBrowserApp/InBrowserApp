import { Button } from "@workspace/ui/components/ui/button"
import { RotateCcw } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { useId, useState } from "react"

import { ResistanceField, ValueField } from "./components/fields"
import { Readings } from "./components/readings"
import { Schematic } from "./components/schematic"
import { feedbackFor, modes, topologies } from "./core/amplifier"
import type { Mode, Topology } from "./core/amplifier"
import { formatNumber, readNumber, readResistance } from "./core/quantities"
import type { ResistanceInput } from "./core/quantities"
import type english from "./messages/en.json"

type Messages = typeof english

const defaults = {
  resistance: { raw: "10", unit: "kΩ" } as ResistanceInput,
  feedback: { raw: "90", unit: "kΩ" } as ResistanceInput,
  targetInverting: "-9",
  targetNonInverting: "10",
  reference: "0",
  low: "-5",
  high: "5",
}
const selectClass =
  "h-9 w-full rounded-md border border-input bg-background px-2 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

function initialFields(locale: string) {
  return { ...defaults, input: formatNumber(0.2, locale) }
}

export default function Client({
  messages,
  locale,
}: {
  messages: Messages
  locale: string
}) {
  const [topology, setTopology] = useState<Topology>("nonInverting")
  const [mode, setMode] = useState<Mode>("gain")
  const [fields, setFields] = useState(() => initialFields(locale))
  const id = useId()
  const resistive = topology !== "follower"
  const inverting = topology === "inverting"
  const target = inverting ? "targetInverting" : "targetNonInverting"
  const firstResistor = inverting
    ? messages.inputResistor
    : messages.groundResistor
  const solution = feedbackFor(
    topology,
    mode,
    readResistance(fields.resistance, locale),
    mode === "gain"
      ? readResistance(fields.feedback, locale)
      : readNumber(fields[target], locale)
  )

  function update<Key extends keyof typeof fields>(
    key: Key,
    value: (typeof fields)[Key]
  ) {
    setFields((previous) => ({ ...previous, [key]: value }))
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(320px,1fr)_minmax(0,1.23fr)]">
      <section
        className="min-w-0 rounded-xl border bg-card p-4 shadow-sm"
        aria-labelledby={`${id}-controls`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id={`${id}-controls`} className="text-base font-semibold">
            {messages.circuit}
          </h2>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setTopology("nonInverting")
              setMode("gain")
              setFields(initialFields(locale))
            }}
          >
            <RotateCcw aria-hidden="true" /> {messages.reset}
          </Button>
        </div>
        <div>
          <label
            className="mb-1.5 block text-sm font-medium"
            htmlFor={`${id}-topology`}
          >
            {messages.topology}
          </label>
          <select
            id={`${id}-topology`}
            value={topology}
            className={selectClass}
            onChange={(event) => setTopology(event.target.value as Topology)}
          >
            {topologies.map((item) => (
              <option key={item} value={item}>
                {messages.topologies[item]}
              </option>
            ))}
          </select>
        </div>
        {resistive && (
          <fieldset className="mt-4 min-w-0">
            <legend className="mb-1.5 text-sm font-medium">
              {messages.mode}
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {modes.map((item) => (
                <label
                  key={item}
                  className={cn(
                    "flex min-h-9 cursor-pointer items-center justify-center rounded-md border px-2 py-1.5 text-center text-sm wrap-anywhere focus-within:ring-2 focus-within:ring-ring",
                    item === mode
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-background hover:bg-muted"
                  )}
                >
                  <input
                    className="sr-only"
                    type="radio"
                    name={`${id}-mode`}
                    value={item}
                    checked={item === mode}
                    onChange={() => setMode(item)}
                  />
                  {messages.modes[item]}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {resistive && (
          <div className="mt-4 grid grid-cols-2 gap-3">
            <ResistanceField
              label={firstResistor}
              symbol={inverting ? "Rᵢₙ" : "Rg"}
              unitLabel={messages.unit.replace("{quantity}", firstResistor)}
              value={fields.resistance}
              onChange={(value) => update("resistance", value)}
            />
            {mode === "gain" ? (
              <ResistanceField
                label={messages.feedbackResistor}
                symbol="Rf"
                unitLabel={messages.unit.replace(
                  "{quantity}",
                  messages.feedbackResistor
                )}
                value={fields.feedback}
                onChange={(value) => update("feedback", value)}
              />
            ) : (
              <ValueField
                label={messages.targetGain}
                unit="V/V"
                value={fields[target]}
                onChange={(value) => update(target, value)}
              />
            )}
          </div>
        )}
        <div className="mt-4 grid grid-cols-2 gap-3 border-t pt-4">
          <ValueField
            label={messages.inputVoltage}
            value={fields.input}
            onChange={(value) => update("input", value)}
          />
          {resistive && (
            <ValueField
              label={messages.referenceVoltage}
              value={fields.reference}
              onChange={(value) => update("reference", value)}
            />
          )}
        </div>
        <fieldset className="mt-4 min-w-0">
          <legend className="mb-2 text-sm font-semibold">
            {messages.swing}
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <ValueField
              label={messages.low}
              value={fields.low}
              onChange={(value) => update("low", value)}
            />
            <ValueField
              label={messages.high}
              value={fields.high}
              onChange={(value) => update("high", value)}
            />
          </div>
        </fieldset>
      </section>

      <section
        className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm"
        aria-labelledby={`${id}-results`}
      >
        <div className="bg-muted/25 p-4">
          <Schematic
            topology={topology}
            label={messages.topologies[topology]}
          />
        </div>
        <div className="border-t p-4">
          <h2 id={`${id}-results`} className="mb-4 text-base font-semibold">
            {messages.results}
          </h2>
          <div aria-live="polite" aria-atomic="true">
            <Readings
              solution={solution}
              input={readNumber(fields.input, locale)}
              reference={resistive ? readNumber(fields.reference, locale) : 0}
              low={readNumber(fields.low, locale)}
              high={readNumber(fields.high, locale)}
              showFeedback={mode === "feedback"}
              locale={locale}
              messages={messages}
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export type { Messages }
