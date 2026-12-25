import { useId, useState, useEffect } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { RotateCcw } from "@workspace/ui/icons"
import {
  defaults,
  schedule,
  time,
  type Input as Values,
  type Mode,
} from "./core/sleep"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const button = "h-auto min-h-11 max-w-full whitespace-normal"
const bar = "flex flex-wrap items-center justify-between gap-2"
const keys = ["bed", "asleep", "wake", "duration", "inBed"] as const
export default function SleepCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [mode, setMode] = useState<Mode>("bed")
  const [input, setInput] = useState(defaults)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const plan = schedule(mode, input)
  function change(next: Mode) {
    if (next === mode) return
    if (!plan.error) {
      const computed =
        mode === "duration"
          ? {
              hours: String(Math.floor(plan.duration / 60)),
              minutes: String(plan.duration % 60),
            }
          : { [mode]: time(plan[mode]) }
      setInput({ ...input, ...computed })
    }
    setMode(next)
  }
  function duration(value: number) {
    const unit = (n: number, unit: string) =>
      n.toLocaleString(lang, { style: "unit", unit, unitDisplay: "short" })
    return [
      value >= 60 ? unit(Math.floor(value / 60), "hour") : "",
      value % 60 ? unit(value % 60, "minute") : "",
    ]
      .filter(Boolean)
      .join(" ")
  }
  function format(k: (typeof keys)[number], value: number) {
    if (k === "duration" || k === "inBed") return duration(value)
    const day = value < 0 ? m.previous : value >= 1440 ? m.next : ""
    return [time(value), day].filter(Boolean).join(" · ")
  }
  const copy = plan.error
    ? ""
    : [
        m.plan,
        ...keys.map((k) => m[k] + " · " + format(k, plan[k])),
        m.delay + " · " + plan.delay.toLocaleString(lang),
      ].join("\n")
  function field(k: keyof Values) {
    const isClock = k === "bed" || k === "wake"
    const invalid =
      plan.field === k ||
      (plan.field === "goal" && (k === "hours" || k === "minutes"))
    return (
      <div key={k} className="grid min-w-0 gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + k}>
          {m[k]}
        </label>
        <Input
          id={id + k}
          dir="ltr"
          type={isClock ? "time" : "text"}
          inputMode={isClock ? undefined : "numeric"}
          autoComplete="off"
          className="h-11 min-w-0 tabular-nums md:text-base dark:[color-scheme:dark]"
          aria-invalid={invalid}
          aria-describedby={invalid ? id + "error" : undefined}
          value={input[k]}
          onChange={(e) => setInput({ ...input, [k]: e.target.value })}
        />
      </div>
    )
  }
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 id={id + "mode"} className="font-semibold">
            {m.find}
          </h2>
          <Button
            variant="outline"
            className={button}
            onClick={() => {
              setInput(defaults)
              setMode("bed")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div
          role="group"
          aria-labelledby={id + "mode"}
          className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
        >
          {(["bed", "wake", "duration"] as const).map((k) => (
            <Button
              key={k}
              variant={mode === k ? "default" : "ghost"}
              className={button + " min-w-0 flex-auto px-2 py-2"}
              aria-pressed={mode === k}
              onClick={() => change(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {mode !== "bed" && field("bed")}
        {mode !== "wake" && field("wake")}
        {mode !== "duration" && (
          <fieldset className="grid min-w-0 grid-cols-2 gap-3">
            <legend className="mb-1.5 text-sm font-medium">{m.goal}</legend>
            {field("hours")}
            {field("minutes")}
          </fieldset>
        )}
        {field("delay")}
        {plan.error && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m[plan.error]}
          </p>
        )}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-semibold">{m.plan}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className={button}
          />
        </div>
        {!plan.error && (
          <>
            <output className="grid gap-1 rounded-lg bg-muted p-4">
              <span className="text-sm text-muted-foreground">{m[mode]}</span>
              <strong className="text-xl tabular-nums sm:text-2xl">
                {format(mode, plan[mode])}
              </strong>
            </output>
            <dl className="grid divide-y">
              {keys
                .filter((k) => k !== mode)
                .map((k) => (
                  <div key={k} className={bar + " py-3"}>
                    <dt className="text-sm">{m[k]}</dt>
                    <dd className="font-medium tabular-nums">
                      {format(k, plan[k])}
                    </dd>
                  </div>
                ))}
            </dl>
          </>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </section>
    </div>
  )
}
