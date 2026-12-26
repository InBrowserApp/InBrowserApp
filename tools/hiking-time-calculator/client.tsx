import { useState, useEffect, useId } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { calculate, units, metric, example, type Field } from "./hike"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 whitespace-normal"
export default function HikingTimeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(example)
  const [unit, setUnit] = useState(metric)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const { result, errors } = calculate(input, unit, lang)
  const hours = new Intl.NumberFormat(lang, { style: "unit", unit: "hour" })
  const minutes = new Intl.NumberFormat(lang, {
    style: "unit",
    unit: "minute",
    maximumFractionDigits: 2,
  })
  function detailMinutes(time: number) {
    if (time > 0 && time < 0.01) return "< " + minutes.format(0.01)
    const rounded = Number(time.toFixed(2)) !== time
    return (rounded ? "≈ " : "") + minutes.format(time)
  }
  function duration(time: number) {
    const h = Math.floor(time / 60),
      min = time % 60
    return [h ? hours.format(h) : "", min || !h ? minutes.format(min) : ""]
      .filter(Boolean)
      .join(" ")
  }
  const rows: [keyof Messages, string][] = []
  if (result) {
    const { finish } = result
    if (finish) {
      rows.push(["finish", finish.clock])
      if (finish.days) rows.push(["days", finish.days.toLocaleString(lang)])
    }
    rows.push(
      ["moving", duration(result.moving)],
      ["flat", detailMinutes(result.flat)],
      ["climb", detailMinutes(result.climb)],
      ["rest", duration(result.rest)]
    )
  }
  const copy = result
    ? [
        m.total + ": " + duration(result.total),
        ...rows.map(
          ([key, value]) =>
            m[key] +
            ": " +
            (lang === "ar" || lang === "he"
              ? "\u2068" + value + "\u2069"
              : value)
        ),
      ].join("\n")
    : ""
  function field(key: Field) {
    const fieldId = id + key
    const error = errors[key]
    const hint = key === "gain" ? m.hint : ""
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={fieldId} className="block leading-snug">
          {m[key]}

          {key === "breaks" && (
            <span className="text-muted-foreground"> ({m.optional})</span>
          )}
        </Label>
        <div className="flex items-center gap-2">
          <Input
            id={fieldId}
            dir="ltr"
            autoComplete="off"
            inputMode={key === "breaks" ? "numeric" : "decimal"}
            className="h-11 min-w-0 tabular-nums md:text-base"
            value={input[key]}
            onChange={(e) => set({ ...input, [key]: e.target.value })}
            aria-invalid={!!error}
            aria-describedby={error || hint ? fieldId + "help" : undefined}
          />
          {key !== "breaks" && (
            <select
              dir="ltr"
              className="h-11 w-28 shrink-0 rounded-lg border border-input bg-background px-2 text-base focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:scheme-dark"
              aria-label={m[key] + " · " + m.unit}
              value={unit[key]}
              onChange={(e) => setUnit({ ...unit, [key]: e.target.value })}
            >
              {Object.keys(units[key]).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {error ? (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={fieldId + "help"}
          >
            {m[error]}
          </p>
        ) : (
          hint && (
            <p className="text-sm text-muted-foreground" id={fieldId + "help"}>
              {hint}
            </p>
          )
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("distance")}
        {field("gain")}
        <div className="grid gap-4 border-t pt-4">
          {field("breaks")}
          <div className="grid min-w-0 gap-1.5">
            <Label className="block leading-snug" htmlFor={id + "start"}>
              {m.start}{" "}
              <span className="text-muted-foreground">({m.optional})</span>
            </Label>
            <Input
              type="time"
              dir="ltr"
              id={id + "start"}
              className="h-11 w-full min-w-0 md:text-base dark:scheme-dark"
              value={input.start}
              onChange={(e) => set({ ...input, start: e.target.value })}
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              set(example)
              setUnit(metric)
            }}
          >
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() =>
              set({ distance: "", gain: "", breaks: "", start: "" })
            }
            disabled={!Object.values(input).some(Boolean)}
          >
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {(result || !Object.keys(errors).length) && (
        <section className={panel + " bg-muted/30"}>
          <div role="status" className="grid min-w-0 gap-4 tabular-nums">
            <h2 className="font-medium">{m.total}</h2>
            {result ? (
              <>
                <strong className="justify-self-start text-3xl">
                  {duration(result.total)}
                </strong>
                <dl className="grid gap-3">
                  {rows.map(([key, value]) => {
                    const detail = key === "flat" || key === "climb"
                    return (
                      <div
                        key={key}
                        className={
                          "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 " +
                          (detail
                            ? "ps-4 text-sm text-muted-foreground"
                            : "border-t pt-3")
                        }
                      >
                        <dt>{m[key]}</dt>
                        <dd className={detail ? "" : "text-lg font-medium"}>
                          <bdi>{value}</bdi>
                        </dd>
                      </div>
                    )
                  })}
                </dl>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">{m.prompt}</p>
            )}
          </div>
          {result && (
            <>
              <p className="text-sm text-muted-foreground">{m.note}</p>
              <ToolCopyButton
                variant="default"
                className={action + " max-w-full justify-self-start"}
                value={copy}
                key={copy}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
            </>
          )}
        </section>
      )}
    </div>
  )
}
