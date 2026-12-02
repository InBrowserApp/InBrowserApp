import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import { useId, useState } from "react"

import { Readings } from "./components/readings"
import { Schematic } from "./components/schematic"
import { readInputs, resistanceUnits, topologies } from "./core/circuit"
import type {
  ResistanceInput,
  ResistanceUnit,
  Topology,
  Triple,
} from "./core/circuit"
import type english from "./messages/en.json"

type Messages = typeof english

const startingTopology = "mixed"
const startingVoltage = "9"
const startingResistors: Triple<ResistanceInput> = [
  { value: "100", unit: "Ω" },
  { value: "200", unit: "Ω" },
  { value: "300", unit: "Ω" },
]

export default function Client({
  messages,
  locale,
}: {
  messages: Messages
  locale: string
}) {
  const [topology, setTopology] = useState<Topology>(startingTopology)
  const [voltage, setVoltage] = useState(startingVoltage)
  const [resistors, setResistors] = useState(startingResistors)
  const id = useId()
  const result = readInputs(topology, voltage, resistors, locale)

  function updateResistor(index: number, update: Partial<ResistanceInput>) {
    setResistors(
      (previous) =>
        previous.map((entry, i) =>
          i === index ? { ...entry, ...update } : entry
        ) as Triple<ResistanceInput>
    )
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(270px,1fr)_minmax(0,1.65fr)]">
      <section className="min-w-0 rounded-xl border bg-card p-4 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">{messages.settings}</h2>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setTopology(startingTopology)
              setVoltage(startingVoltage)
              setResistors(startingResistors)
            }}
          >
            <RotateCcw aria-hidden="true" />
            {messages.reset}
          </Button>
        </div>

        <fieldset className="mb-4">
          <legend className="mb-2 text-sm font-medium">
            {messages.topology}
          </legend>
          <div className="flex flex-wrap gap-1.5">
            {topologies.map((mode) => (
              <label
                key={mode}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-md border px-2.5 text-sm focus-within:ring-2 focus-within:ring-ring",
                  mode === topology
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background hover:bg-muted"
                )}
              >
                <input
                  className="sr-only"
                  type="radio"
                  name={`${id}-topology`}
                  value={mode}
                  checked={mode === topology}
                  onChange={() => setTopology(mode)}
                />
                {messages.topologies[mode]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-x-3 gap-y-4">
          <div className="min-w-0">
            <label
              htmlFor={`${id}-voltage`}
              className="mb-1.5 block text-sm font-medium"
            >
              {messages.source}
            </label>
            <div className="flex items-center gap-2" dir="ltr">
              <Input
                id={`${id}-voltage`}
                inputMode="decimal"
                className="min-w-0"
                value={voltage}
                onChange={(event) => setVoltage(event.target.value)}
              />
              <span className="text-sm text-muted-foreground">V</span>
            </div>
          </div>
          {resistors.map(({ value, unit }, index) => {
            const number = String(index + 1)
            const label = messages.resistorLabel.replace("{number}", number)
            return (
              <div key={index} className="min-w-0">
                <label
                  htmlFor={`${id}-r${index}`}
                  title={label}
                  className="mb-1.5 block text-sm font-medium"
                >
                  <bdi>R{index + 1}</bdi>
                </label>
                <div className="flex items-center gap-1.5" dir="ltr">
                  <Input
                    id={`${id}-r${index}`}
                    aria-label={label}
                    inputMode="decimal"
                    className="min-w-0"
                    value={value}
                    onChange={(event) =>
                      updateResistor(index, { value: event.target.value })
                    }
                  />
                  <select
                    aria-label={messages.resistorUnit.replace(
                      "{number}",
                      number
                    )}
                    value={unit}
                    onChange={(event) =>
                      updateResistor(index, {
                        unit: event.target.value as ResistanceUnit,
                      })
                    }
                    className="h-8 rounded-md border border-input bg-background px-1 text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    {Object.keys(resistanceUnits).map((unit) => (
                      <option key={unit} value={unit}>
                        {unit}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm">
        <div className="bg-muted/25 p-2 sm:p-4">
          <Schematic
            topology={topology}
            label={messages.diagram.replace(
              "{topology}",
              messages.topologies[topology]
            )}
          />
        </div>
        {result.kind === "valid" ? (
          <Readings
            network={result.network}
            messages={messages}
            locale={locale}
          />
        ) : (
          <p
            role="status"
            className="border-t px-4 py-5 text-sm text-muted-foreground"
          >
            {messages[result.kind]}
          </p>
        )}
      </section>
    </div>
  )
}

export type { Messages }
