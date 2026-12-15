import { useCallback, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Checkbox } from "@workspace/ui/components/ui/checkbox"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { estimate, formatAmount, units, type Trip } from "./core/estimate"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function FuelCostCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const [trip, setTrip] = useState<Trip>(() => ({
    distance: (300).toLocaleString(lang),
    distanceUnit: "km",
    roundTrip: false,
    economy: (7.5).toLocaleString(lang),
    economyUnit: "L/100 km",
    price: (1.6).toLocaleString(lang, { minimumFractionDigits: 2 }),
    priceUnit: "L",
  }))
  // Preserve edits made in the server-rendered fields before hydration.
  const readField = useCallback(
    (field: HTMLInputElement | HTMLSelectElement | null) => {
      if (!field) return
      const key = field.name as keyof Trip
      const value = field.value
      setTrip((current) =>
        current[key] === value ? current : { ...current, [key]: value }
      )
    },
    []
  )

  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const { values, result } = estimate(trip, lang)
  const cost = result ? formatAmount(result.cost, lang, 2, 2) : "—"
  const rows = [
    [
      m.totalDistance,
      result
        ? formatAmount(result.totalDistance, lang) + " " + trip.distanceUnit
        : "—",
    ],
    [
      m.fuel,
      result
        ? formatAmount(result.fuel, lang, 0, 2) + " " + trip.priceUnit
        : "—",
    ],
    [
      m.costPerUnit.replace("{unit}", isolate(trip.distanceUnit)),
      result ? formatAmount(result.costPerUnit, lang, 2) : "—",
    ],
  ] as const
  const summary = result
    ? [[m.estimate, cost], ...rows]
        .map(([label, value]) => label + ": " + isolate(value))
        .join("\n")
    : ""

  function field(key: keyof typeof units) {
    const unit = `${key}Unit` as const
    const invalid = !!trip[key].trim() && !values[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="text-base leading-snug">
          {m[key]}
        </Label>
        <div className="flex gap-2">
          <Input
            id={id + key}
            className="h-11 tabular-nums rtl:text-right"
            dir="ltr"
            inputMode="decimal"
            autoComplete="off"
            name={key}
            ref={readField}
            value={trip[key]}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? id + key + "Error" : undefined}
            onChange={(event) => readField(event.currentTarget)}
          />
          <select
            aria-label={m[unit]}
            dir="ltr"
            className="h-11 w-32 shrink-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
            name={unit}
            ref={readField}
            value={trip[unit]}
            onChange={(event) => readField(event.currentTarget)}
          >
            {units[key].map((name) => (
              <option key={name} value={name}>
                {key === "price" ? "/ " + name : name}
              </option>
            ))}
          </select>
        </div>
        {invalid && (
          <p id={id + key + "Error"} className="text-sm text-destructive">
            {key === "price" ? m.priceError : m.error}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-2">
          {field("distance")}
          <Label className="min-h-7 cursor-pointer justify-self-start leading-snug">
            <Checkbox
              checked={trip.roundTrip}
              onCheckedChange={(value) =>
                setTrip({ ...trip, roundTrip: value === true })
              }
            />
            {m.roundTrip}
          </Label>
        </div>
        {field("economy")}
        {field("price")}
      </div>
      <div className="grid min-w-0 content-evenly gap-5 rounded-xl border bg-muted/40 p-4 [overflow-wrap:anywhere] tabular-nums sm:p-5">
        <div className="border-b pb-5">
          <span id={id + "estimate"} className="font-medium">
            {m.estimate}
          </span>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <output
              dir="ltr"
              aria-labelledby={id + "estimate"}
              className="text-3xl font-semibold"
            >
              {cost}
            </output>
            <ToolCopyButton
              key={summary}
              value={summary}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.copyFailed}
              className="min-h-10"
            />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{m.currency}</p>
        </div>
        <dl className="grid gap-4">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd dir="ltr" className="font-medium">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
