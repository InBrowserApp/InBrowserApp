import { useEffect, useId, useState, useRef } from "react"
import type { WeightUnit } from "@workspace/body-measurements"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, ChevronDown, Eraser } from "@workspace/ui/icons"
import {
  activities,
  estimate,
  speed,
  type Activity,
  type Session,
} from "./core/energy"
import type english from "./messages/en.json"
export type Messages = typeof english
const example: Session = {
  unit: "kg",
  weight: "80",
  duration: "30",
  activity: "brisk",
  custom: "",
}
const bar = "flex flex-wrap items-center justify-between gap-2"
const panel = "grid min-w-0 content-start gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const keys = Object.keys(activities) as Activity[]
const outputs = ["total", "active", "rest"] as const

export default function CaloriesBurnedCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const first = useRef<HTMLInputElement>(null)
  const [input, setInput] = useState(example)
  const [unit, setUnit] = useState<WeightUnit>("kg")
  const { activity, duration, custom } = input
  const { errors, result, displayed } = estimate(input, lang, unit)
  const empty = !displayed && !duration && !(activity === "custom" && custom)
  const label = (k: Activity) => m[k === "runTen" ? "run" : k]
  const range = speed(activity, lang)
  const met = activities[activity]?.toLocaleString(lang) ?? custom.trim()
  const isolate = (text: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + text + "\u2069" : text
  const copy = result
    ? [
        label(activity) +
          " · " +
          isolate([met + " MET", range].filter(Boolean).join(" · ")),
        m.weight + ": " + isolate(displayed.trim() + " " + unit),
        m.duration + ": " + duration.trim(),
        ...outputs.map((k) => m[k] + ": " + isolate(result[k] + " kcal")),
      ].join("\n")
    : ""

  function field(k: "weight" | "duration" | "custom") {
    const error = errors[k]
    return (
      <div className="grid min-w-0 gap-1.5">
        <Label className="leading-snug" htmlFor={id + k}>
          {m[k]}
        </Label>
        <div className="flex items-center gap-2">
          <Input
            id={id + k}
            ref={k === "weight" ? first : undefined}
            className="h-11 min-w-0 md:text-base"
            dir="ltr"
            required
            inputMode="decimal"
            autoComplete="off"
            value={k === "weight" ? displayed : input[k]}
            onChange={(e) =>
              setInput({
                ...input,
                [k]: e.target.value,
                unit: k === "weight" ? unit : input.unit,
              })
            }
            aria-invalid={!!error}
            aria-describedby={error ? id + k + "-error" : undefined}
          />
          {k === "weight" && (
            <div
              className="flex gap-1 rounded-lg bg-muted p-1"
              role="group"
              aria-label={m.unit}
            >
              {(["kg", "lb"] as const).map((u) => (
                <Button
                  key={u}
                  variant={unit === u ? "default" : "ghost"}
                  className="h-9 min-w-10"
                  aria-pressed={unit === u}
                  onClick={() => setUnit(u)}
                >
                  {u}
                </Button>
              ))}
            </div>
          )}
        </div>
        {error && (
          <p
            role="alert"
            id={id + k + "-error"}
            className="text-sm text-destructive"
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.session}</h2>
          <Button
            variant="outline"
            className={action}
            onClick={() => {
              if (empty) {
                setInput(example)
                setUnit("kg")
              } else
                setInput({ ...input, weight: "", duration: "", custom: "" })
              first.current?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 gap-1.5">
          <Label htmlFor={id + "activity"}>{m.activity}</Label>
          <div className="relative flex min-h-11 items-center justify-between gap-2 rounded-lg border border-input px-3 py-2 focus-within:ring-2 focus-within:ring-ring">
            <span aria-hidden="true">{label(activity)}</span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground"
            />
            <select
              id={id + "activity"}
              className="absolute inset-0 size-full min-w-0 cursor-pointer text-base opacity-0"
              aria-describedby={
                activity === "custom" ? undefined : id + "-intensity"
              }
              value={activity}
              onChange={(e) =>
                setInput({ ...input, activity: e.target.value as Activity })
              }
            >
              {keys.map((k) => (
                <option key={k} value={k}>
                  {[label(k), speed(k, lang)].filter(Boolean).join(" · ")}
                </option>
              ))}
            </select>
          </div>
          {activity !== "custom" && (
            <p
              id={id + "-intensity"}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground"
            >
              <bdi dir="ltr" className="font-medium text-foreground">
                {met} MET
              </bdi>
              {range && <bdi dir="ltr">{range}</bdi>}
            </p>
          )}
        </div>
        {activity === "custom" && field("custom")}
        {field("weight")}
        {field("duration")}
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.estimate}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <dl className="grid gap-3 tabular-nums">
              <div className="grid gap-2 rounded-lg bg-muted p-3">
                <dt className="text-sm font-medium">{m.total}</dt>
                <dd className="text-3xl font-semibold">
                  <bdi dir="ltr">
                    {result.total} <span className="text-base">kcal</span>
                  </bdi>
                </dd>
              </div>
              {(["active", "rest"] as const).map((k) => (
                <div key={k} className={bar}>
                  <dt className="flex items-center gap-2 text-sm">
                    <span
                      aria-hidden="true"
                      className={
                        "size-2.5 shrink-0 rounded-full " +
                        (k === "active"
                          ? "bg-primary"
                          : "bg-muted-foreground/45")
                      }
                    />
                    {m[k]}
                  </dt>
                  <dd className="font-medium" dir="ltr">
                    {result[k]} kcal
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {result && (
          <div
            aria-hidden="true"
            className="h-2 overflow-hidden rounded-full bg-muted-foreground/45"
          >
            <div
              className="h-full bg-primary"
              style={{ width: result.activePercent + "%" }}
            />
          </div>
        )}
        <div className="grid gap-2 text-sm text-muted-foreground">
          <p>{m.note}</p>
          <p>{m.scope}</p>
        </div>
      </section>
    </div>
  )
}
