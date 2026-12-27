import { useId, useState, useEffect } from "react"
import { Results } from "./results"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, RotateCcw } from "@workspace/ui/icons"
import {
  calculate,
  example,
  frequencies,
  initial,
  weekends,
  type Input as Schedule,
  type Messages,
} from "./paydays"
export type { Messages } from "./paydays"

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const field = "grid min-w-0 gap-1.5"
const label = "text-sm font-medium"
const inputClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base dark:scheme-dark"
const action = "h-auto min-h-11 max-w-full whitespace-normal"
const hint = "text-sm text-muted-foreground"
const errorClass = "text-sm text-destructive"
const current = () => ({ ...initial, year: String(new Date().getFullYear()) })

export default function PaydayCalendarGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, setInput] = useState(initial)
  const [badAnchor, setBadAnchor] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setInput(current())
    setReady(true)
  }, [])
  function update(fields: Partial<Schedule>) {
    if (
      fields.anchor !== undefined ||
      fields.frequency === "monthly" ||
      fields.frequency === "twice"
    )
      setBadAnchor(false)
    setInput({ ...input, ...fields })
  }
  const { frequency } = input
  const anchored = frequency === "weekly" || frequency === "biweekly"
  const { plan, errors } = calculate(input)
  if (badAnchor) errors.anchor = "dateError"
  const number = new Intl.NumberFormat(lang, { useGrouping: false }).format
  function daySelect(k: "day" | "first" | "second") {
    const error = k === "second" && !!errors.second
    return (
      <div className={field}>
        <label className={label} htmlFor={id + k}>
          {m[k]}
        </label>
        <select
          className={inputClass}
          id={id + k}
          value={input[k]}
          aria-invalid={error}
          aria-describedby={error ? id + "order" : id + "short"}
          onChange={(e) => update({ [k]: Number(e.currentTarget.value) })}
        >
          {Array.from({ length: k === "first" ? 30 : 31 }, (_, i) => (
            <option key={i} value={i + 1}>
              {i === 30 ? m.last : number(i + 1)}
            </option>
          ))}
        </select>
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <fieldset disabled={!ready} className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{m.schedule}</h2>
          {anchored && !input.anchor ? (
            <Button
              variant="outline"
              className={action}
              onClick={() => update(example)}
            >
              <BookOpen />
              {m.example}
            </Button>
          ) : (
            <Button
              variant="ghost"
              className={action}
              onClick={() => update(current())}
            >
              <RotateCcw />
              {m.reset}
            </Button>
          )}
        </div>
        <div className={field}>
          <label className={label} htmlFor={id + "year"}>
            {m.year}
          </label>
          <Input
            id={id + "year"}
            dir="ltr"
            className="h-11 md:text-base"
            inputMode="numeric"
            autoComplete="off"
            value={input.year}
            aria-invalid={ready && !!errors.year}
            aria-describedby={
              ready && errors.year ? id + "yearError" : undefined
            }
            onChange={(e) =>
              update({ year: e.target.value.replace(/\p{Bidi_Control}/gu, "") })
            }
          />
          {ready && errors.year && (
            <p role="alert" id={id + "yearError"} className={errorClass}>
              {m.yearError}
            </p>
          )}
        </div>
        <div className={field}>
          <label className={label} htmlFor={id + "frequency"}>
            {m.frequency}
          </label>
          <select
            id={id + "frequency"}
            className={inputClass}
            value={frequency}
            onChange={(e) =>
              update({
                frequency: e.currentTarget.value as Schedule["frequency"],
              })
            }
          >
            {frequencies.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
        </div>
        {anchored ? (
          <div className={field}>
            <label className={label} htmlFor={id + "anchor"}>
              {m.anchor}
            </label>
            <Input
              type="date"
              dir="ltr"
              min="1000-01-01"
              max="9999-12-31"
              id={id + "anchor"}
              className="h-11 min-w-0 md:text-base dark:scheme-dark"
              value={input.anchor}
              aria-invalid={!!errors.anchor}
              aria-describedby={id + "anchorHint"}
              onBlur={(e) => setBadAnchor(e.currentTarget.validity.badInput)}
              onChange={(e) => update({ anchor: e.currentTarget.value })}
            />
            <p
              id={id + "anchorHint"}
              role={errors.anchor ? "alert" : undefined}
              className={errors.anchor ? errorClass : hint}
            >
              {errors.anchor ? m.dateError : m.anchorHint}
            </p>
          </div>
        ) : (
          <div className={field}>
            <div className="grid auto-cols-fr gap-2 min-[440px]:grid-flow-col [&_label]:self-end [&>div]:row-span-2 [&>div]:grid-rows-subgrid">
              {daySelect(frequency === "monthly" ? "day" : "first")}
              {frequency === "twice" && daySelect("second")}
            </div>
            {errors.second && (
              <p id={id + "order"} role="alert" className={errorClass}>
                {m.orderError}
              </p>
            )}
            <p id={id + "short"} className={hint}>
              {m.short}
            </p>
          </div>
        )}
        <div className={field}>
          <label className={label} htmlFor={id + "weekend"}>
            {m.weekend}
          </label>
          <select
            id={id + "weekend"}
            className={inputClass}
            value={input.weekend}
            onChange={(e) =>
              update({ weekend: e.currentTarget.value as Schedule["weekend"] })
            }
          >
            {weekends.map((k) => (
              <option key={k} value={k}>
                {m[k]}
              </option>
            ))}
          </select>
          <p className={hint}>{m.holiday}</p>
        </div>
      </fieldset>
      {(!ready || !Object.keys(errors).length) && (
        <section className={panel + " bg-muted/30"}>
          <h2 className="font-semibold">{m.plan}</h2>
          {plan ? (
            <Results
              key={JSON.stringify(input)}
              plan={plan}
              lang={lang}
              messages={m}
            />
          ) : (
            <p className={hint}>{m.prompt}</p>
          )}
        </section>
      )}
    </div>
  )
}
