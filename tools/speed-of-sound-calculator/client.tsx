import { useId, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  metersPerUnit,
  units,
  type Field,
  type Length,
  type Reading,
  type Temperature,
} from "./core/sound"
import type english from "./messages/en.json"
export type Messages = typeof english
const exampleAir: Reading<Temperature> = { text: "20", unit: "°C" }
const examplePath: Reading<Length | "ms"> = { text: "10", unit: "m" }
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-10 max-w-full whitespace-normal"
export default function SpeedOfSoundCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const id = useId()
  const [air, setAir] = useState(exampleAir)
  const [path, setPath] = useState(examplePath)
  const [tempUnit, setTemp] = useState<Temperature>("°C")
  const [length, setLength] = useState<Length>("m")
  const result = calculate(air, path, tempUnit, length, lang)
  const { speed, invalid } = result
  const selected = {
    temperature: tempUnit,
    distance: length,
    delay: "ms",
  } as const
  function edit(field: Field, raw: string) {
    const text = raw.replace(/\p{Bidi_Control}/gu, "")
    if (field === "temperature") setAir({ text, unit: tempUnit })
    else setPath({ text, unit: selected[field] })
  }
  function field(k: Field) {
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + k} className="block leading-snug">
          {m[k]} <bdi className="sr-only">({selected[k]})</bdi>
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + k}
            dir="ltr"
            autoComplete="off"
            inputMode={k === "temperature" ? "text" : "decimal"}
            className="h-11 min-w-0 font-mono md:text-base"
            value={result[k]}
            aria-invalid={invalid[k]}
            aria-describedby={invalid[k] ? id + k + "error" : undefined}
            onChange={(e) => edit(k, e.currentTarget.value)}
          />
          {k === "delay" ? (
            <span
              dir="ltr"
              className="grid w-20 shrink-0 place-items-center rounded-lg bg-muted"
            >
              ms
            </span>
          ) : (
            <select
              aria-label={k === "temperature" ? m.tempUnit : m.distanceUnit}
              dir="ltr"
              className="h-11 w-20 shrink-0 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
              value={selected[k]}
              onChange={(e) =>
                k === "temperature"
                  ? setTemp(e.target.value as Temperature)
                  : setLength(e.target.value as Length)
              }
            >
              {units[k].map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {invalid[k] && (
          <p
            id={id + k + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {k === "temperature" ? m.tempError : m.numberError}
          </p>
        )}
      </div>
    )
  }
  function fmt(n: number, unit: string) {
    return (
      n.toLocaleString(lang, {
        maximumFractionDigits: 2,
        minimumFractionDigits: 2,
        useGrouping: false,
      }) +
      " " +
      unit
    )
  }
  const speeds =
    speed === null
      ? []
      : [
          fmt(speed, "m/s"),
          fmt(speed / metersPerUnit.ft, "ft/s"),
          fmt(speed * 3.6, "km/h"),
          fmt(speed / 0.44704, "mph"),
        ]
  const includePath =
    result.distance.trim() &&
    result.delay.trim() &&
    !invalid.distance &&
    !invalid.delay
  function reading(text: string) {
    return lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  }
  const copy =
    speed === null
      ? ""
      : [
          m.temperature +
            " " +
            reading(result.temperature.trim() + " " + tempUnit),
          m.speed + " " + reading(speeds.join(" · ")),
          ...(includePath
            ? [
                m.distance +
                  " " +
                  reading(result.distance.trim() + " " + length),
                m.delay + " " + reading(result.delay.trim() + " ms"),
              ]
            : []),
          m.note,
        ].join("\n")
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className={panel}>{field("temperature")}</div>
      <section
        className={panel + " md:col-start-2 md:row-span-2 md:row-start-1"}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.speed}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        <div aria-live="polite" className="grid min-w-0 gap-3 tabular-nums">
          {speed === null ? (
            <p className="text-sm text-muted-foreground">
              {invalid.temperature ? "—" : m.empty}
            </p>
          ) : (
            speeds.map((s, i) => (
              <bdi
                dir="ltr"
                key={i}
                className={
                  i === 0
                    ? "text-3xl font-semibold sm:text-4xl"
                    : "border-t pt-3 text-lg font-medium"
                }
              >
                {s}
              </bdi>
            ))
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </section>
      <div className={panel}>
        <h2 className="font-medium">{m.travel}</h2>
        {field("distance")}
        {field("delay")}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        <Button
          variant="outline"
          className={button}
          onClick={() => {
            setAir(exampleAir)
            setPath(examplePath)
            setTemp("°C")
            setLength("m")
          }}
        >
          <RotateCcw />
          {m.reset}
        </Button>
      </div>
    </div>
  )
}
