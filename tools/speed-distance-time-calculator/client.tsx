import { useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, blank, units, modes, parts } from "./core/travel"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function SpeedDistanceTimeCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [data, set] = useState(example)
  const { mode } = data
  const { errors, results } = calculate(data, lang)
  const empty =
    (mode === "distance" || !data.distance.trim()) &&
    (mode === "speed" || !data.speed.trim()) &&
    (mode === "time" || parts.every((k) => !data[k].trim()))
  const copy = results.length ? [m[mode], ...results].join("\n") : ""
  function field(k: "distance" | "speed") {
    const unit = k === "distance" ? "distanceUnit" : "speedUnit"
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + k}>{m[k]}</Label>
        <div className="flex gap-2">
          <Input
            id={id + k}
            dir="ltr"
            autoComplete="off"
            inputMode="decimal"
            value={data[k]}
            onChange={(e) => set({ ...data, [k]: e.target.value })}
            aria-invalid={!!errors[k]}
            aria-describedby={errors[k] ? id + k + "error" : undefined}
            className="h-11 min-w-0 tabular-nums md:text-base"
          />
          <select
            aria-label={m[unit]}
            dir="ltr"
            className="h-11 w-24 rounded-lg border border-input bg-background px-2 dark:scheme-dark"
            value={data[unit]}
            onChange={(e) => set({ ...data, [unit]: e.target.value })}
          >
            {units[unit].map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </div>
        {errors[k] && (
          <p
            id={id + k + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {m.invalid}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.find}</h2>
          <Button
            size="sm"
            variant="ghost"
            className="h-auto min-h-10 max-w-full whitespace-normal"
            onClick={() => {
              set(empty ? { ...example, mode } : { ...data, ...blank })
              document
                .getElementById(
                  id + (mode === "distance" ? "speed" : "distance")
                )
                ?.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="radiogroup"
          aria-label={m.find}
          className="flex flex-wrap gap-1 rounded-xl bg-muted p-1"
        >
          {modes.map((k) => (
            <label
              key={k}
              className="grid min-h-11 min-w-min flex-1 cursor-pointer place-items-center rounded-lg p-1 text-center text-sm font-medium [overflow-wrap:normal] text-muted-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-ring forced-colors:has-checked:outline"
            >
              <input
                type="radio"
                name={id}
                className="sr-only"
                checked={mode === k}
                onChange={() => set({ ...data, mode: k })}
              />
              {m[k]}
            </label>
          ))}
        </div>
        {mode !== "distance" && field("distance")}
        {mode !== "speed" && field("speed")}
        {mode !== "time" && (
          <fieldset className="grid min-w-0 gap-2">
            <legend className="mb-2 text-sm font-medium">{m.time}</legend>
            <div className="grid grid-cols-3 items-end gap-2">
              {parts.map((k) => (
                <div key={k} className="grid min-w-0 gap-1.5">
                  <Label
                    className="text-sm leading-snug text-muted-foreground"
                    htmlFor={id + k}
                  >
                    {m[k]}
                  </Label>
                  <Input
                    id={id + k}
                    dir="ltr"
                    autoComplete="off"
                    inputMode={k === "seconds" ? "decimal" : "numeric"}
                    placeholder="0"
                    aria-invalid={errors.time?.includes(k) ?? false}
                    aria-describedby={id + "hint"}
                    value={data[k]}
                    onChange={(e) => set({ ...data, [k]: e.target.value })}
                    className="h-11 min-w-0 tabular-nums md:text-base"
                  />
                </div>
              ))}
            </div>
            <p
              id={id + "hint"}
              role={errors.time ? "alert" : undefined}
              className={
                errors.time
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {errors.time ? m.invalidTime : m.elapsed}
            </p>
          </fieldset>
        )}
      </div>
      <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/40 p-4 sm:p-5">
        <div className="flex min-h-10 items-center justify-between gap-2">
          <h2 className="font-semibold">{m[mode]}</h2>
          <ToolCopyButton
            key={copy}
            size="icon-sm"
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <p className="text-sm text-muted-foreground">{m[`${mode}Formula`]}</p>
        <div role="status" className="grid min-w-0 gap-3 tabular-nums">
          {results.length ? (
            <>
              <bdi
                dir="ltr"
                className="text-3xl font-semibold tracking-tight rtl:text-right"
              >
                {results[0]}
              </bdi>
              {mode === "time" && (
                <span className="text-sm text-muted-foreground">{m.clock}</span>
              )}
              {results.slice(1).map((line) => (
                <div key={line} className="border-t pt-3 font-medium">
                  <bdi dir="ltr">{line}</bdi>
                </div>
              ))}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.missing}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
