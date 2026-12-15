import { useId, useState } from "react"

import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  calculatePlan,
  clock,
  distancePrecision,
  readNumber,
  readTime,
  timeFields,
} from "./core/pace"
import type { Source, TimeFields, Unit } from "./core/pace"
import type english from "./messages/en.json"

export type Messages = typeof english

const races = [
  ["five", 5],
  ["ten", 10],
  ["half", 21.0975],
  ["full", 42.195],
] as const
const emptyTime = { hours: "", minutes: "", seconds: "" }
const selectClass =
  "h-11 rounded-lg border border-input bg-background px-2 text-base outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"

export default function RunningPaceCalculator({
  lang,
  messages: m,
}: Readonly<{ lang: string; messages: Messages }>) {
  const id = useId()
  const number = new Intl.NumberFormat(lang, {
    maximumFractionDigits: distancePrecision,
    useGrouping: false,
  })
  const [distance, setDistance] = useState("5")
  const [unit, setUnit] = useState<Unit>("km")
  const [basis, setBasis] = useState<Unit>("km")
  const [input, setInput] = useState<{ source: Source; fields: TimeFields }>({
    source: "time",
    fields: timeFields(1500),
  })
  const length = readNumber(distance, lang)
  const seconds = readTime(input.fields, lang)
  const plan = seconds
    ? calculatePlan(length, unit, seconds, input.source, basis)
    : null
  const distanceError = !!distance.trim() && !length?.gt(0)
  const timeError =
    !seconds && Object.values(input.fields).some((v) => v.trim())
  const splits = plan?.splits ?? []
  const rows = splits.map(({ distance, seconds }, index) => {
    const marker = `${number.format(distance)} ${m[basis]}`
    const label =
      index === splits.length - 1 ? `${m.finish} · ${marker}` : marker
    return { label, seconds }
  })
  const copy = rows.length
    ? [
        `${m.distance}\t${m.elapsed}`,
        ...rows.map(
          ({ label, seconds }) => `${label}\t${clock(seconds, "clipboard")}`
        ),
      ].join("\n")
    : ""

  function duration(source: Source) {
    const pace = source !== "time"
    const editing =
      source === input.source || (pace && input.source !== "time" && !plan)
    const result = plan?.[source]
    const fields = editing
      ? input.fields
      : result != null
        ? timeFields(result, pace)
        : emptyTime
    const invalid = editing && timeError
    const parts: (keyof TimeFields)[] = pace
      ? ["minutes", "seconds"]
      : ["hours", "minutes", "seconds"]
    return (
      <fieldset className="min-w-0">
        <legend className="mb-2 font-medium">{pace ? m.pace : m.time}</legend>
        <div className="flex flex-wrap items-end gap-2">
          {parts.map((part) => {
            const field = id + source + part
            return (
              <div key={part} className="grid min-w-18 flex-1 gap-1.5">
                <Label
                  htmlFor={field}
                  className="text-sm leading-snug [overflow-wrap:anywhere] text-muted-foreground"
                >
                  {m[part]}
                </Label>
                <Input
                  id={field}
                  dir="ltr"
                  className="h-11 tabular-nums"
                  inputMode="numeric"
                  placeholder="0"
                  value={fields[part]}
                  aria-invalid={invalid || undefined}
                  aria-describedby={invalid ? id + "error" : id + "hint"}
                  onInput={(event) =>
                    setInput({
                      source,
                      fields: { ...fields, [part]: event.currentTarget.value },
                    })
                  }
                />
              </div>
            )
          })}
          {pace && (
            <select
              className={selectClass + " min-w-max flex-1"}
              aria-label={m.basis}
              value={basis}
              onChange={(event) => setBasis(event.currentTarget.value as Unit)}
            >
              <option value="km">{m.perKm}</option>
              <option value="mi">{m.perMi}</option>
            </select>
          )}
        </div>
        {invalid && (
          <p className="mt-2 text-sm text-destructive" id={id + "error"}>
            {m.timeError}
          </p>
        )}
      </fieldset>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="grid min-w-0 content-start gap-5 rounded-xl border bg-card p-4 sm:p-5">
        <div className="grid gap-2">
          <Label className="text-base" htmlFor={id + "distance"}>
            {m.distance}
          </Label>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <Input
              id={id + "distance"}
              dir="ltr"
              className="h-11 tabular-nums"
              inputMode="decimal"
              value={distance}
              required
              aria-invalid={distanceError || undefined}
              aria-describedby={
                distanceError ? id + "distance-error" : undefined
              }
              onChange={(event) => setDistance(event.currentTarget.value)}
            />
            <select
              className={selectClass}
              aria-label={m.unit}
              value={unit}
              onChange={(event) => setUnit(event.currentTarget.value as Unit)}
            >
              <option value="km">{m.km}</option>
              <option value="mi">{m.mi}</option>
            </select>
          </div>
          {distanceError && (
            <p id={id + "distance-error"} className="text-sm text-destructive">
              {m.distanceError}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {races.map(([key, km]) => {
              const selected = unit === "km" && !!length?.eq(km)
              return (
                <Button
                  key={key}
                  type="button"
                  variant={selected ? "default" : "outline"}
                  size="sm"
                  className="min-h-9 transition-transform"
                  aria-pressed={selected}
                  onClick={() => {
                    setDistance(number.format(km))
                    setUnit("km")
                  }}
                >
                  {m[key]}
                </Button>
              )
            })}
          </div>
        </div>
        {duration("time")}
        {duration(basis)}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </div>
      <section className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div role="status" className="grid grid-cols-2 gap-3">
          {plan?.time != null && (
            <span className="sr-only">
              {m.time} {clock(plan.time)}
            </span>
          )}
          {(["km", "mi"] as const).map((key) => (
            <div
              key={key}
              className="flex flex-col items-start justify-between rounded-lg bg-muted/60 px-3 py-2.5 [overflow-wrap:anywhere]"
            >
              <div className="text-sm text-muted-foreground">
                {key === "km" ? m.perKm : m.perMi}
              </div>
              <bdi dir="ltr" className="text-2xl font-semibold tabular-nums">
                {plan ? clock(plan[key], "pace") : "—"}
              </bdi>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id={id + "splits"} className="font-semibold">
            {m.splits}
          </h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
            className="min-h-9"
          />
        </div>
        {rows.length ? (
          <div
            className="max-h-72 overflow-auto rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            role="region"
            aria-labelledby={id + "splits"}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keep long split tables keyboard-scrollable.
            tabIndex={0}
          >
            <table className="w-full text-sm tabular-nums">
              <thead className="sticky top-0 bg-card text-muted-foreground">
                <tr className="border-b">
                  <th scope="col" className="pb-2 text-start font-medium">
                    {m.distance}
                  </th>
                  <th scope="col" className="pb-2 text-end font-medium">
                    {m.elapsed}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ label, seconds }, index) => (
                  <tr
                    key={index}
                    className="border-b last:border-0 last:font-semibold"
                  >
                    <td className="py-2">{label}</td>
                    <td className="py-2 text-end">
                      <bdi dir="ltr">{clock(seconds)}</bdi>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{m.empty}</p>
        )}
      </section>
    </div>
  )
}
