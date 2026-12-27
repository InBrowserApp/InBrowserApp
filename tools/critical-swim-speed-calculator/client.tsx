import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { calculate, clockFormatter, readTime } from "./core/pace"
import type english from "./messages/en.json"
export type Messages = typeof english
const blank = { minutes: "", seconds: "" }
const empty = { 400: blank, 200: blank }
const example = {
  400: { minutes: "6", seconds: "40" },
  200: { minutes: "3", seconds: "10" },
}
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function CriticalSwimSpeedCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [times, setTimes] = useState(empty)
  const [unit, setUnit] = useState("m")
  const long = readTime(times[400], lang)
  const short = readTime(times[200], lang)
  const result =
    long.ticks && short.ticks ? calculate(long.ticks, short.ticks) : null
  const error =
    long.invalid || short.invalid
      ? "invalid"
      : long.ticks && short.ticks && !result
        ? "check"
        : ""
  const output = result && formatResult(result, lang, unit, m)

  function trial(distance: 400 | 200, time: ReturnType<typeof readTime>) {
    return (
      <fieldset
        className="min-w-0"
        aria-describedby={error === "check" ? id : undefined}
      >
        <legend className="mb-2 font-medium">
          <bdi dir="ltr">
            {distance} {unit}
          </bdi>
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {(["minutes", "seconds"] as const).map((key) => (
            <label
              className="grid min-w-0 content-end gap-1.5 text-sm text-muted-foreground"
              key={key}
            >
              {m[key]}
              <Input
                className="h-11 text-foreground tabular-nums"
                dir="ltr"
                inputMode={key === "minutes" ? "numeric" : "decimal"}
                autoComplete="off"
                placeholder="0"
                value={times[distance][key]}
                aria-invalid={time.invalid?.[key]}
                aria-describedby={time.invalid?.[key] ? id : undefined}
                onChange={(e) =>
                  setTimes({
                    ...times,
                    [distance]: { ...times[distance], [key]: e.target.value },
                  })
                }
              />
            </label>
          ))}
        </div>
      </fieldset>
    )
  }
  return (
    <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.trials}</h2>
          <div className="flex flex-wrap gap-1">
            <Button
              className={action}
              size="sm"
              variant="outline"
              onClick={() => setTimes(example)}
            >
              {m.example}
            </Button>
            <Button
              className={action}
              size="sm"
              variant="ghost"
              disabled={
                !Object.values(times).some((t) => t.minutes || t.seconds)
              }
              onClick={() => setTimes(empty)}
            >
              {m.clear}
            </Button>
          </div>
        </div>
        <label className="grid gap-1.5 text-sm font-medium">
          {m.unit}
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
          >
            <option value="m">{m.metres} (m)</option>
            <option value="yd">{m.yards} (yd)</option>
          </select>
        </label>
        {trial(400, long)}
        {trial(200, short)}
        {error && (
          <p id={id} className="text-sm text-destructive" role="alert">
            {m[error]}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className={panel}>
        <div className="grid gap-3" role="status">
          <h2 className="font-medium">{m.pace}</h2>
          <div
            className="flex flex-wrap items-baseline gap-2 rtl:justify-end"
            dir="ltr"
          >
            <span className="text-4xl font-semibold tabular-nums">
              {output?.pace ?? "—"}
            </span>
            <span className="text-muted-foreground">/ 100 {unit}</span>
          </div>
          {output ? (
            <>
              <div className={bar + " text-sm"}>
                <span className="text-muted-foreground">{m.speed}</span>
                <bdi dir="ltr" className="font-medium tabular-nums">
                  {output.speed}
                </bdi>
              </div>
              <h3 className="border-t pt-4 font-medium">{m.targets}</h3>
              <dl className="grid gap-3">
                {output.targets.map(({ name, value }) => (
                  <div key={name} className={bar}>
                    <dt className="text-sm text-muted-foreground">
                      <bdi dir="ltr">{name}</bdi>
                    </dt>
                    <dd className="font-medium tabular-nums" dir="ltr">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            !error && <p className="text-sm text-muted-foreground">{m.empty}</p>
          )}
        </div>
        {output && (
          <ToolCopyButton
            key={output.copy}
            value={output.copy}
            variant="default"
            size="default"
            className={action}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        )}
      </section>
    </div>
  )
}

function formatResult(
  result: NonNullable<ReturnType<typeof calculate>>,
  lang: string,
  unit: string,
  m: Messages
) {
  const clock = clockFormatter(lang)
  const pace = clock(result.pace)
  const speed =
    result.speed.toLocaleString(lang, { maximumFractionDigits: 3 }) +
    " " +
    unit +
    "/s"
  const targets = result.targets.map(({ distance, ticks }) => ({
    name: distance + " " + unit,
    value: clock(ticks),
  }))
  const ltr = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const copy = [
    m.pace + ": " + ltr(pace + " / 100 " + unit),
    m.speed + ": " + ltr(speed),
    m.targets,
    ...targets.map(({ name, value }) => ltr(name + ": " + value)),
  ].join("\n")
  return { pace, speed, targets, copy }
}
