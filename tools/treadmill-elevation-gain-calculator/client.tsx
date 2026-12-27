import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus, RotateCcw, Trash2 } from "@workspace/ui/icons"
import {
  calculate,
  example,
  units,
  type Field,
  type Interval,
} from "./core/workout"
import type english from "./messages/en.json"

export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"

export default function TreadmillElevationGainCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [workout, setWorkout] = useState([example])
  const { rows, total } = calculate(workout, lang)
  function format(n: number, unit: string, digits = 1) {
    const step = 10 ** -digits
    const small = n > 0 && n < step
    return (
      (small ? "< " : "") +
      (small ? step : n).toLocaleString(lang, {
        maximumFractionDigits: digits,
      }) +
      " " +
      unit
    )
  }
  const meters = total && format(total.gain, "m")
  const feet = total && format(total.gain / 0.3048, "ft")
  const distance =
    total &&
    format(total.distance / 1000, "km", 3) +
      " · " +
      format(total.distance / 1609.344, "mi", 3)

  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const copy = distance
    ? `${m.gain}: ${isolate(meters + " · " + feet)}\n${m.distance}: ${isolate(distance)}`
    : ""

  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[3fr_2fr]">
      <fieldset disabled={!ready} className={panel}>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
        {workout.map((interval, i) => {
          const row = rows[i]!
          function update(change: Partial<Interval>) {
            setWorkout(
              workout.map((item, index) =>
                index === i ? { ...item, ...change } : item
              )
            )
          }
          function field(key: Field) {
            const error = row.errors[key]
            const fieldId = id + i + key
            return (
              <div className="grid min-w-0 gap-1.5">
                <label className="text-sm font-medium" htmlFor={fieldId}>
                  {m[key]}
                </label>
                <div className="flex gap-2">
                  <Input
                    id={fieldId}
                    dir="ltr"
                    inputMode={key === "grade" ? "text" : "decimal"}
                    autoComplete="off"
                    className="h-11 min-w-0 tabular-nums md:text-base"
                    value={interval[key]}
                    onChange={(event) => update({ [key]: event.target.value })}
                    aria-invalid={!!error}
                    aria-describedby={error ? fieldId + "error" : undefined}
                  />
                  {(key === "speed" || key === "distance") && (
                    <select
                      dir="ltr"
                      className="h-11 w-24 shrink-0 rounded-md border border-input bg-background px-2 text-base dark:scheme-dark"
                      aria-label={m.unit}
                      value={interval.unit}
                      onChange={(event) =>
                        update({ unit: event.target.value as Interval["unit"] })
                      }
                    >
                      {units.map((unit) => (
                        <option key={unit}>{unit}</option>
                      ))}
                    </select>
                  )}
                </div>
                {error && (
                  <span
                    id={fieldId + "error"}
                    className="text-sm text-destructive"
                  >
                    {m[error]}
                  </span>
                )}
              </div>
            )
          }
          return (
            <fieldset
              key={i}
              className="grid min-w-0 gap-3 border-t pt-3"
              aria-label={m.interval + " " + (i + 1)}
            >
              {workout.length > 1 && (
                <div className="flex items-center gap-3 text-sm">
                  <strong>
                    {m.interval} {i + 1}
                  </strong>
                  <bdi
                    dir="ltr"
                    className="ms-auto text-muted-foreground tabular-nums"
                  >
                    {row.gain !== undefined && format(row.gain, "m")}
                  </bdi>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={m.remove + " " + (i + 1)}
                    onClick={() =>
                      setWorkout(workout.filter((_, index) => index !== i))
                    }
                  >
                    <Trash2 />
                  </Button>
                </div>
              )}
              {field(row.timed ? "speed" : "distance")}
              <div
                className={
                  row.timed
                    ? "grid grid-cols-2 gap-3 *:row-span-3 *:grid-rows-subgrid"
                    : undefined
                }
              >
                {row.timed && field("minutes")}
                {field("grade")}
              </div>
            </fieldset>
          )
        })}
        <div className="flex flex-wrap justify-between gap-2">
          <Button
            variant="outline"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() =>
              setWorkout([...workout, workout[workout.length - 1]!])
            }
          >
            <Plus />
            {m.add}
          </Button>
          <Button
            variant="ghost"
            className="h-auto min-h-10 whitespace-normal"
            onClick={() => setWorkout([example])}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
      </fieldset>
      <section aria-label={m.gain} className={panel + " lg:sticky lg:top-20"}>
        <div className="grid gap-2" aria-live="polite" aria-atomic="true">
          <h2 className="font-medium">{m.gain}</h2>
          {total ? (
            <>
              <bdi dir="ltr" className="text-3xl font-semibold tabular-nums">
                {meters}
              </bdi>
              <bdi dir="ltr" className="text-xl tabular-nums">
                {feet}
              </bdi>
              <div className="mt-2 grid gap-1 border-t pt-3 text-sm">
                <span className="text-muted-foreground">{m.distance}</span>
                <bdi dir="ltr" className="font-medium tabular-nums">
                  {distance}
                </bdi>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.missing}</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready || !total}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-10"
        />
      </section>
    </div>
  )
}
