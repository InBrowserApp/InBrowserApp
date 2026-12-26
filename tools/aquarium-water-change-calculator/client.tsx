/// <reference lib="es2023.intl" />
import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import type Decimal from "decimal.js"
import { calculate, example, type Field } from "./water"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const units = { liters: "L", us: "US gal", imperial: "Imp gal" }
type Unit = keyof typeof units

export default function AquariumWaterChangeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState({
    volume: "80",
    percent: "25",
    count: "1",
    tank: "",
    source: "",
  })
  const [unit, setUnit] = useState<Unit>("liters")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { errors, result } = calculate(input, lang)
  function field(key: Field) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]}
        </Label>
        <div className="flex gap-2">
          <Input
            id={id + key}
            dir="ltr"
            autoComplete="off"
            className="h-11 min-w-0 tabular-nums md:text-base"
            inputMode={key === "count" ? "numeric" : "decimal"}
            onFocus={(e) => e.currentTarget.select()}
            value={input[key]}
            onChange={(e) => set({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={
              error
                ? id + key + "error"
                : key === "tank" || key === "source"
                  ? id + "hint"
                  : undefined
            }
          />
          {key === "volume" && (
            <select
              aria-label={m.unit}
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
              className="h-11 max-w-[55%] rounded-lg border border-input bg-background px-2 text-base focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
            >
              {(Object.keys(units) as Unit[]).map((u) => (
                <option key={u} value={u}>
                  {m[u]}
                </option>
              ))}
            </select>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + key + "error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  const rounding = {
    maximumFractionDigits: 3,
    roundingMode: "halfEven",
  } as const
  const fmt = new Intl.NumberFormat(lang, rounding)
  const percent = new Intl.NumberFormat(lang, { ...rounding, style: "percent" })
  function format(n: Decimal) {
    return n.gt(0) && n.lt("0.001")
      ? "< " + fmt.format(0.001)
      : fmt.format(n.toString() as `${number}`)
  }
  function share(n: Decimal, other: Decimal) {
    if (n.gt(0) && n.lt("0.001")) return "< " + percent.format(0.00001)
    if (other.gt(0) && other.lt("0.001")) return "> " + percent.format(0.99999)
    return percent.format(n.div(100).toString() as `${number}`)
  }
  const volumeUnit = units[unit]
  const rows: [string, string][] = []
  if (result) {
    if (!result.total.eq(result.each))
      rows.push([m.total, format(result.total) + " " + volumeUnit])
    rows.push(
      [m.replaced, share(result.replaced, result.remaining)],
      [m.remaining, share(result.remaining, result.replaced)]
    )
    if (result.first) rows.push([m.first, format(result.first) + " mg/L"])
    if (result.final) rows.push([m.final, format(result.final) + " mg/L"])
  }
  const each = result ? format(result.each) + " " + volumeUnit : ""
  const copy = result
    ? [
        [m.volume, input.volume + " " + volumeUnit],
        [m.percent, input.percent],
        [m.count, input.count],
        ...(result.first
          ? [
              [m.tank, input.tank],
              [m.source, input.source],
            ]
          : []),
        [m.each, each],
        ...rows,
      ]
        .map(
          ([k, v]) =>
            k +
            ": " +
            (lang === "ar" || lang === "he" ? "\u2066" + v + "\u2069" : v)
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("volume")}
        {field("percent")}
        {field("count")}
        <div className="grid gap-3 border-t pt-4">
          <h2 className="font-medium">{m.nitrate}</h2>
          <p id={id + "hint"} className="text-sm text-muted-foreground">
            {m.hint}
          </p>
          {field("tank")}
          {field("source")}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              set(example)
              setUnit("liters")
            }}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            disabled={!Object.values(input).some(Boolean)}
            onClick={() =>
              set({ volume: "", percent: "", count: "", tank: "", source: "" })
            }
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      <section className={panel + " bg-muted/30"}>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          <h2 className="font-medium">{m.each}</h2>
          {result ? (
            <>
              <strong className="text-3xl">
                <bdi dir="ltr">{each}</bdi>
              </strong>
              <div
                aria-hidden="true"
                className="flex h-3 overflow-hidden rounded-full bg-slate-300 dark:bg-slate-600"
              >
                <div
                  className="bg-sky-600 dark:bg-sky-400"
                  style={{ width: result.replaced.toNumber() + "%" }}
                />
              </div>
              <dl className="grid gap-3">
                {rows.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                  >
                    <dt className="text-sm text-muted-foreground">{k}</dt>
                    <dd className="text-lg font-medium">
                      <bdi dir="ltr">{v}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {result.first && (
                <p className="text-sm text-muted-foreground">{m.note}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </div>
        {result && (
          <ToolCopyButton
            key={copy}
            variant="default"
            className={action + " justify-self-start"}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </section>
    </div>
  )
}
