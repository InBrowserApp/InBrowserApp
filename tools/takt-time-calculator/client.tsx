import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, format, target, type Field } from "./core/takt"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
export default function TaktTimeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(example)
  const { errors, result } = calculate(input, lang)
  function field(key: Field, hint?: string) {
    const error = errors[key]
    const help = error ? m[error] : hint
    const unit =
      key === "shift" ? "shiftUnit" : key === "cycle" ? "cycleUnit" : null
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor={id + key} className="leading-snug">
          {m[key]}
        </Label>
        <div className="flex min-w-0 gap-2">
          <Input
            id={id + key}
            autoComplete="off"
            dir="ltr"
            inputMode={key === "demand" ? "numeric" : "decimal"}
            className="h-11 min-w-0 md:text-base"
            aria-invalid={!!error}
            aria-describedby={help ? id + key + "-help" : undefined}
            value={input[key]}
            onChange={(e) => setInput({ ...input, [key]: e.target.value })}
          />
          {unit && (
            <select
              dir="ltr"
              className="h-11 w-24 rounded-lg border border-input bg-background px-3 text-base dark:scheme-dark"
              aria-label={m.unit.replace("{field}", m[key])}
              value={input[unit]}
              onChange={(e) => setInput({ ...input, [unit]: e.target.value })}
            >
              {(key === "shift" ? ["h", "min"] : ["s", "min"]).map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          )}
        </div>
        {help && (
          <p
            id={id + key + "-help"}
            role={error ? "alert" : undefined}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
          >
            {help}
          </p>
        )}
      </div>
    )
  }
  function report() {
    if (!result)
      return Object.keys(errors).length ? null : (
        <p className={panel + " text-muted-foreground"} role="status">
          {m.empty}
        </p>
      )
    const { takt, available, demand, rate, comparison: c } = result
    const seconds = target(takt, lang)
    const minutes = target(takt.div(60), lang)
    const rows = [
      [m.available, format(available, lang) + " min"],
      [m.demand, format(demand, lang)],
      [m.rate, format(rate, lang)],
    ]
    const details: string[][] = []
    let note = errors.cycle ? "" : m.compare
    if (c) {
      details.push([m.capacity, format(c.capacity, lang)])
      if (!c.gap.isZero())
        details.push([
          c.gap.lt(0) ? m.shortfall : m.surplus,
          format(c.gap.abs(), lang),
        ])
      if (!c.remaining.isZero())
        details.push([
          c.remaining.lt(0) ? m.extra : m.spare,
          format(c.remaining.abs(), lang) + " min",
        ])
      note = c.gap.isZero() ? m.exact : ""
    }
    const copy = [
      [m.takt, seconds + " s · " + minutes + " min"],
      ...rows,
      ...(c
        ? [
            [
              m.cycle,
              input.cycle.trim().replace(/\p{Bidi_Control}/gu, "") +
                " " +
                input.cycleUnit,
            ],
          ]
        : []),
      ...details,
    ]
      .map((row) => row.join(" · "))
      .join("\n")
    function list(items: string[][]) {
      return (
        <dl className="grid gap-2">
          {items.map(([label, value]) => (
            <div key={label} className={bar}>
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd dir="ltr" className="font-semibold">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )
    }
    return (
      <section className={panel + " bg-muted/20"}>
        <div className={bar}>
          <h2 className="font-semibold">{m.takt}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.copyFailed}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9.5rem),1fr))] gap-3 rounded-lg border bg-card p-4">
            {[
              [m.seconds, seconds],
              [m.minutes, minutes],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-2xl font-semibold">
                  <bdi dir="ltr">{value}</bdi>
                </p>
                <p className="text-sm text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
          {list(rows)}
          {c && <div className="border-t pt-4">{list(details)}</div>}
          {note && <p className="text-sm text-muted-foreground">{note}</p>}
        </div>
      </section>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 lg:grid-cols-2">
      <section className={panel}>
        {field("shift")}
        {field("breaks", m.breakHint)}
        {field("demand")}
        {field("cycle", m.cycleHint)}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className={action}
            onClick={() => setInput(example)}
          >
            <BookOpen data-icon="inline-start" />
            {m.example}
          </Button>
          <Button
            variant="ghost"
            className={action}
            onClick={() => {
              setInput({
                ...input,
                shift: "",
                breaks: "",
                demand: "",
                cycle: "",
              })
              document.getElementById(id + "shift")?.focus()
            }}
          >
            <Eraser data-icon="inline-start" />
            {m.clear}
          </Button>
        </div>
      </section>
      {report()}
    </div>
  )
}
