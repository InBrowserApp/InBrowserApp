import { useEffect, useId, useState } from "react"
import { MAX_ISO_DATE, MIN_ISO_DATE } from "@workspace/calendar-date"
import { names } from "@workspace/calendar-date/month"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, RotateCcw } from "@workspace/ui/icons"
import { WorkCalendar, weekdays } from "./calendar"
import { Result } from "./result"
import {
  calculate,
  defaults,
  initial,
  example,
  type Input as Plan,
  type Messages,
} from "./planner"
export type { Messages } from "./planner"

const panel = "grid min-w-0 content-start gap-3 rounded-xl border p-4 sm:p-5"
const label = "grid min-w-0 gap-1.5 text-sm font-medium"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const error = "text-sm text-destructive"
export default function PtoMaximizer({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [input, setInput] = useState(initial)
  const [choice, select] = useState(0)
  const id = useId()
  useEffect(() => setInput(defaults()), [])
  const ready = input !== initial
  const { days, result, dateError, budgetError } = calculate(input, lang)
  const labels = names(lang).weekdays
  function update(change: Partial<Plan>) {
    setInput({ ...input, ...change })
    select(0)
  }
  function date(k: "start" | "end") {
    return (
      <label className={label}>
        {m[k]}
        <Input
          type="date"
          dir="ltr"
          className="h-11 min-w-0 font-normal md:text-base dark:scheme-dark"
          min={MIN_ISO_DATE}
          max={MAX_ISO_DATE}
          value={input[k]}
          onChange={(e) => update({ [k]: e.target.value })}
          aria-invalid={ready && !!dateError}
          aria-describedby={ready && dateError ? id + "date" : undefined}
        />
      </label>
    )
  }
  return (
    <fieldset
      disabled={!ready}
      className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr]"
    >
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <h2 className="font-semibold">{m.plan}</h2>
          <div className="flex flex-wrap gap-1">
            <Button
              variant="ghost"
              className={action}
              onClick={() => update(example)}
            >
              <BookOpen />
              {m.example}
            </Button>
            <Button
              variant="ghost"
              className={action}
              onClick={() => update(defaults())}
            >
              <RotateCcw />
              {m.reset}
            </Button>
          </div>
        </div>
        <div className="grid items-end gap-3 min-[410px]:grid-cols-2">
          {date("start")}
          {date("end")}
        </div>
        {ready && dateError && (
          <p role="status" id={id + "date"} className={error}>
            {m[dateError]}
          </p>
        )}
        <label className={label}>
          {m.budget}
          <Input
            inputMode="numeric"
            autoComplete="off"
            value={input.budget}
            className="h-11 font-normal md:text-base"
            onChange={(e) => update({ budget: e.target.value })}
            aria-invalid={budgetError}
            aria-describedby={budgetError ? id + "budget" : undefined}
          />
        </label>
        {budgetError && (
          <p role="status" id={id + "budget"} className={error}>
            {m.budgetError}
          </p>
        )}
        <fieldset className="grid min-w-0 grid-cols-7 gap-1">
          <legend className="mb-1.5 text-sm font-medium">{m.week}</legend>
          {weekdays.map((i) => {
            const work = input.week.includes(i)
            return (
              <Button
                key={i}
                variant={work ? "default" : "outline"}
                className="h-11 min-w-0 px-0 text-xs"
                aria-pressed={work}
                aria-label={labels[i]!.full}
                onClick={() => {
                  const week = work
                    ? input.week.filter((day) => day !== i)
                    : [...input.week, i]
                  const changes = Object.fromEntries(
                    Object.entries(input.changes).filter(
                      ([iso]) => new Date(iso).getUTCDay() !== i
                    )
                  )
                  update({ week, changes })
                }}
              >
                {labels[i]!.short}
              </Button>
            )
          })}
        </fieldset>
      </section>
      {days && (
        <section
          className={panel + " lg:col-start-2 lg:row-span-2 lg:row-start-1"}
        >
          <WorkCalendar
            key={input.start + input.end}
            {...{ days, input, lang, m, update }}
          />
        </section>
      )}
      {result && (
        <section className={panel + " bg-muted/30"}>
          <h2 className="font-semibold">{m.best}</h2>
          <Result {...{ days, result, lang, m, choice, select }} />
        </section>
      )}
    </fieldset>
  )
}
