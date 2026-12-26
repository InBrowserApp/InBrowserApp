import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { Button } from "@workspace/ui/components/ui/button"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  choices,
  display,
  example,
  type Field,
  type Group,
} from "./core/heating"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const defaults = { volume: "L", temperature: "°C", power: "W" }

function duration(seconds: number, lang: string) {
  const total = Math.round(seconds)
  const part = (n: number, unit: string) =>
    n.toLocaleString(lang, { style: "unit", unit, unitDisplay: "short" })
  if (!total) return ["< " + part(1, "second")]
  const hours = Math.floor(total / 3600),
    minutes = Math.floor(total / 60) % 60,
    rest = total % 60
  return [
    hours && part(hours, "hour"),
    minutes && part(minutes, "minute"),
    rest && part(rest, "second"),
  ].filter((value): value is string => typeof value === "string")
}

export default function WaterHeatingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const [units, setUnits] = useState(defaults)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, result } = calculate(input, lang)
  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 5 })
    .format
  const time = result ? duration(result.seconds, lang) : []
  const rows = result
    ? ([
        ["time", time.join(" ")],
        ["electricity", format(result.electricity) + " kWh"],
        ["heat", format(result.heat) + " kJ"],
      ] as const)
    : []
  const copy = rows
    .map(
      ([k, v]) =>
        m[k] +
        " · " +
        (k !== "time" && (lang === "ar" || lang === "he")
          ? "\u2066" + v + "\u2069"
          : v)
    )
    .join("\n")
  function selector(key: Group) {
    return (
      <select
        name={key + "Unit"}
        aria-label={m[key]}
        dir="ltr"
        className="h-11 rounded-md border bg-background px-2 dark:scheme-dark"
        value={units[key]}
        onChange={(e) => setUnits({ ...units, [key]: e.target.value })}
      >
        {choices[key].map((u) => (
          <option key={u}>{u}</option>
        ))}
      </select>
    )
  }
  function field(key: Field) {
    const temp = key === "start" || key === "target"
    const unit = temp
      ? units.temperature
      : key === "efficiency"
        ? "%"
        : units[key]
    const error = errors[key]
    return (
      <div
        className={
          temp
            ? "row-span-2 grid min-w-0 grid-rows-subgrid"
            : "grid min-w-0 gap-2"
        }
      >
        <Label htmlFor={id + key} className="block self-end leading-snug">
          {m[key]}
          {temp && <bdi dir="ltr"> ({unit})</bdi>}
        </Label>
        <div className="grid content-start gap-2">
          <div className="flex min-w-0 gap-2" dir="ltr">
            <Input
              id={id + key}
              name={key}
              required
              inputMode="decimal"
              autoComplete="off"
              className="h-11 min-w-0 tabular-nums md:text-base"
              value={display(input[key], unit, lang)}
              onChange={(e) =>
                setInput({
                  ...input,
                  [key]: {
                    text: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
                    unit,
                  },
                })
              }
              aria-invalid={!!error}
              aria-describedby={error ? id + key + "err" : undefined}
            />
            {(key === "volume" || key === "power") && selector(key)}
          </div>
          {error && (
            <p
              className="text-sm text-destructive"
              id={id + key + "err"}
              role="alert"
            >
              {m[error]}
            </p>
          )}
        </div>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("volume")}
        <div className={bar}>
          <span className="text-sm font-medium">{m.temperature}</span>
          {selector("temperature")}
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {field("start")}
          {field("target")}
        </div>
        {field("power")}
        {field("efficiency")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="outline"
          className="h-auto min-h-10 justify-self-start whitespace-normal"
          onClick={() => {
            setInput(example)
            setUnits(defaults)
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </fieldset>
      <section className={panel} hidden={Object.keys(errors).length > 0}>
        <div className={bar}>
          <h2 className="font-medium">{m.time}</h2>
          {result && (
            <ToolCopyButton
              key={copy}
              disabled={!ready}
              value={copy}
              copyLabel={m.copy}
              copiedLabel={m.copied}
              failedLabel={m.failed}
            />
          )}
        </div>
        <div role="status" className="tabular-nums">
          {rows[0] ? (
            <>
              <strong className="text-2xl font-semibold sm:text-3xl">
                {time.map((part, i) => (
                  <span key={part}>
                    {i > 0 && " "}
                    <bdi className="inline-block max-w-full">{part}</bdi>
                  </span>
                ))}
              </strong>
              <dl className="mt-4 divide-y border-t">
                {rows.slice(1).map(([key, v]) => (
                  <div className={bar + " py-3"} key={key}>
                    <dt className="text-sm text-muted-foreground">{m[key]}</dt>
                    <dd className="font-medium" dir="ltr">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
      </section>
    </div>
  )
}
