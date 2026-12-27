import { useEffect, useId, useRef, useState } from "react"
import { flushSync } from "react-dom"
import {
  MAX_ISO_DATE,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download } from "@workspace/ui/icons"
import {
  calculate,
  calendar,
  description,
  initial,
  tasks,
  type Inputs,
  type Messages,
} from "./schedule"
export type { Messages } from "./schedule"

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "min-h-11 h-auto max-w-full whitespace-normal"
export default function SpacedRepetitionScheduleGenerator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [input, set] = useState(initial)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const topicsRef = useRef<HTMLTextAreaElement>(null)
  const examRef = useRef<HTMLInputElement>(null)
  const [partialExam, setPartialExam] = useState(false)
  useEffect(() => {
    set({ ...initial, start: toLocalISODate(new Date()) })
    setReady(true)
  }, [])
  function update(change: Partial<Inputs>) {
    set((current) => ({ ...current, ...change }))
    setFailed(false)
  }
  function reset() {
    if (examRef.current) examRef.current.value = ""
    topicsRef.current?.focus()
    setPartialExam(false)
    update({ ...initial, start: toLocalISODate(new Date()) })
  }
  // A partially typed date can have an empty value without firing change.
  function checkExam() {
    setPartialExam(!!examRef.current?.validity.badInput)
  }
  const { errors, plan } = calculate(input, lang, partialExam)
  const dates = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  })
  function field(k: keyof Inputs, hint?: string) {
    const error = errors[k]
    const help = error ? m[error] : hint
    const props = {
      id: id + k,
      value: input[k],
      autoComplete: "off",
      "aria-invalid": !!error,
      "aria-describedby": help ? id + k + "help" : undefined,
    }
    const date = k === "start" || k === "exam"
    return (
      <div className="grid min-w-0 content-start gap-1.5">
        <label className="text-sm font-medium" htmlFor={id + k}>
          {m[k]}
        </label>
        {k === "topics" ? (
          <Textarea
            {...props}
            ref={topicsRef}
            dir="auto"
            placeholder={m.sample}
            className="field-sizing-fixed h-32 resize-y md:text-base"
            onChange={(e) => update({ topics: e.target.value })}
          />
        ) : (
          <Input
            {...props}
            dir="ltr"
            className="h-11 min-w-0 md:text-base dark:scheme-dark"
            {...(date
              ? { type: "date", min: "1000-01-01", max: MAX_ISO_DATE }
              : k === "pace"
                ? { inputMode: "numeric" as const }
                : {})}
            {...(k === "exam"
              ? { ref: examRef, onKeyUp: checkExam, onBlur: checkExam }
              : {})}
            onChange={(e) => {
              if (k === "exam") checkExam()
              update({ [k]: e.currentTarget.value })
            }}
          />
        )}
        {help && (
          <p
            id={id + k + "help"}
            className={
              error
                ? "text-sm text-destructive"
                : "text-sm text-muted-foreground"
            }
            role={error ? "alert" : undefined}
          >
            {help}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        {field("topics", m.topicsHint)}
        <div className="grid gap-x-3 gap-y-1.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 [&_label]:self-end [&>div]:row-span-3 [&>div]:grid-rows-subgrid">
          {field("start")}
          {field("exam")}
        </div>
        {field("pace")}
        {field("offsets", m.offsetsHint)}
        <div className="flex flex-wrap gap-2">
          {!input.topics.trim() && (
            <Button
              variant="outline"
              className={action}
              onClick={() => {
                flushSync(() => update({ topics: m.sample }))
                topicsRef.current?.focus()
                topicsRef.current?.select()
              }}
            >
              {m.example}
            </Button>
          )}
          <Button variant="ghost" className={action} onClick={reset}>
            {m.clear}
          </Button>
        </div>
      </fieldset>
      {!Object.keys(errors).length && (
        <section className={panel + " bg-muted/30"}>
          <h2 id={id + "plan"} className="font-semibold">
            {m.plan}
          </h2>
          {plan ? (
            <>
              <div role="status" className="grid gap-2">
                <p className="text-sm">
                  {dates.formatRange(
                    plan.days[0]!.date,
                    plan.days.at(-1)!.date
                  )}
                </p>
                <dl className="grid grid-cols-2 gap-3">
                  {(["days", "reviews"] as const).map((key) => (
                    <div
                      key={key}
                      className="flex flex-col justify-between gap-1"
                    >
                      <dt className="text-sm text-muted-foreground">
                        {m[key]}
                      </dt>
                      <dd className="text-2xl font-semibold tabular-nums">
                        {(key === "days"
                          ? plan.days.length
                          : plan.reviews
                        ).toLocaleString(lang)}
                      </dd>
                    </div>
                  ))}
                </dl>
                {plan.excluded > 0 && (
                  <p className="text-sm">
                    {m.excluded} ·{" "}
                    <strong>{plan.excluded.toLocaleString(lang)}</strong>
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  className={action}
                  onClick={async () => {
                    setFailed(false)
                    try {
                      const data = await calendar(plan.days, m)
                      downloadBlob(
                        new Blob([data], {
                          type: "text/calendar;charset=utf-8",
                        }),
                        "study-schedule.ics"
                      )
                    } catch {
                      setFailed(true)
                    }
                  }}
                >
                  <Download />
                  {m.download}
                </Button>
                <ToolCopyButton
                  className={action}
                  key={JSON.stringify(input)}
                  value={() =>
                    plan.days
                      .map(
                        (day) =>
                          dates.format(day.date) + "\n" + description(day, m)
                      )
                      .join("\n\n")
                  }
                  copyLabel={m.copy}
                  copiedLabel={m.copied}
                  failedLabel={m.failed}
                />
              </div>
              {failed && (
                <p role="alert" className="text-sm text-destructive">
                  {m.downloadError}
                </p>
              )}
              <ol
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The schedule scrolls independently of the page.
                tabIndex={0}
                aria-labelledby={id + "plan"}
                className="grid max-h-96 min-w-0 gap-3 overflow-y-auto pe-2 text-sm focus-visible:outline-ring"
              >
                {plan.days.map((day) => (
                  <li
                    className="grid min-w-0 gap-2 border-t pt-3"
                    key={day.date.getTime()}
                  >
                    <time
                      className="font-semibold"
                      dateTime={toISODate(day.date)}
                    >
                      {dates.format(day.date)}
                    </time>
                    {tasks.map(
                      (k) =>
                        day[k].length > 0 && (
                          <div
                            key={k}
                            className="grid grid-cols-[minmax(6.25rem,30%)_1fr] gap-2"
                          >
                            <span className="text-muted-foreground">
                              {m[k]}
                            </span>
                            <ul>
                              {day[k].map((topic, i) => (
                                <li key={i}>
                                  <bdi>{topic}</bdi>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )
                    )}
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </section>
      )}
    </div>
  )
}
