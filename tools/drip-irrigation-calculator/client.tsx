import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Label } from "@workspace/ui/components/ui/label"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { calculate, type Inputs, type Target } from "./core/drip"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const select =
  "h-11 w-full min-w-0 rounded-md border bg-background px-2 text-base dark:scheme-dark"

export default function DripIrrigationCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [units, setUnits] = useState<"metric" | "us">("metric")
  const [target, setTarget] = useState<Target>("minutes")
  const [defaults] = useState(() => {
    const n = new Intl.NumberFormat(lang).format
    const shared = { plants: n(12), emitters: n(2), minutes: n(30) }
    return {
      metric: { ...shared, rate: n(2), water: n(3) },
      us: { ...shared, rate: n(0.5), water: n(1) },
    }
  })
  const [values, setValues] = useState(defaults)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const input = values[units]
  const { result, invalid } = calculate(input, target, lang)
  const water = units === "metric" ? "L" : "US gal"
  const rate = water + "/h"
  const given = target === "minutes" ? "water" : "minutes"
  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 12 })
    .format
  const duration = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
    .format
  const unit = {
    water,
    minutes: "min",
    rate,
    flow: rate,
    perPlant: rate,
    total: water,
    count: "",
    plants: "",
    emitters: "",
  }
  const keys = [target, given, "total", "flow", "perPlant", "count"] as const
  const rows = result
    ? keys.map((key) => ({
        key,
        value:
          key === "minutes" && result.minutes >= 0.01
            ? duration(result.minutes) + " min"
            : (format(result[key]) + " " + unit[key]).trim(),
      }))
    : []
  const copy = rows
    .map(
      ({ key, value }) =>
        m[key] +
        " · " +
        (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
    )
    .join("\n")

  function field(key: keyof Inputs) {
    const count = key === "plants" || key === "emitters"
    const error = id + key + "Error"
    return (
      <div key={key} className="grid min-w-0 content-start gap-2">
        <Label
          htmlFor={id + key}
          className="flex-wrap justify-between leading-snug"
        >
          {m[key]}
          {unit[key] && (
            <bdi dir="ltr" className="text-muted-foreground">
              {unit[key]}
            </bdi>
          )}
        </Label>
        <Input
          id={id + key}
          name={key}
          className="h-11 min-w-0 tabular-nums md:text-base"
          dir="ltr"
          inputMode={count ? "numeric" : "decimal"}
          autoComplete="off"
          required
          value={input[key]}
          onChange={(e) =>
            setValues({
              ...values,
              [units]: { ...input, [key]: e.target.value },
            })
          }
          aria-invalid={!!invalid[key]}
          aria-describedby={invalid[key] ? error : undefined}
        />
        {invalid[key] && (
          <p id={error} role="alert" className="text-sm text-destructive">
            {count ? m.whole : m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.setup}</h2>
          <Button
            variant="outline"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => setValues({ ...values, [units]: defaults[units] })}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.solve}
            <select
              className={select}
              value={target}
              onChange={(e) => setTarget(e.target.value as Target)}
            >
              <option value="minutes">{m.minutes}</option>
              <option value="water">{m.water}</option>
            </select>
          </label>
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.units}
            <select
              className={select}
              value={units}
              onChange={(e) => setUnits(e.target.value as typeof units)}
            >
              <option value="metric">{m.metric}</option>
              <option value="us">{m.us}</option>
            </select>
          </label>
          {field(given)}
          {field("rate")}
          {field("emitters")}
          {field("plants")}
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            disabled={!ready}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <dl role="status" className="divide-y tabular-nums">
          {rows.map(({ key, value }, index) => (
            <div
              key={key}
              className="flex flex-wrap items-baseline justify-between gap-x-3 py-2.5"
            >
              <dt className="text-sm text-muted-foreground">{m[key]}</dt>
              <dd
                dir="ltr"
                className={
                  index === 0 ? "text-2xl font-semibold" : "font-medium"
                }
              >
                {value}
              </dd>
            </div>
          ))}
          {!result && (
            <div>
              <dt>{m[target]}</dt>
              <dd>—</dd>
            </div>
          )}
        </dl>
      </section>
    </div>
  )
}
