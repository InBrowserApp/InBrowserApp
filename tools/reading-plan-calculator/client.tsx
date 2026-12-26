import { useId, useState, useEffect } from "react"
import { MIN_ISO_DATE, MAX_ISO_DATE, toISODate } from "@workspace/calendar-date"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { defaults, initial, plan, weekdays } from "./plan"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel = "grid min-w-0 gap-4 rounded-xl border p-4 sm:p-5"
const action = "h-auto min-h-10 whitespace-normal"

export default function ReadingPlanCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [draft, setDraft] = useState<typeof initial | null>(null)
  useEffect(() => setDraft(defaults(new Date())), [])
  const inputs = draft ?? initial
  const state = plan(inputs, lang)
  const { error, result } = state
  const short = new Intl.DateTimeFormat(lang, {
    weekday: ["ar", "he", "th", "vi"].includes(lang) ? "narrow" : "short",
    timeZone: "UTC",
  })
  const long = new Intl.DateTimeFormat(lang, {
    weekday: "long",
    timeZone: "UTC",
  })
  const date = new Intl.DateTimeFormat(lang, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
    calendar: "gregory",
  })
  function field(key: "first" | "last" | "start" | "end") {
    const isDate = key === "start" || key === "end"
    const invalid = state[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key} className="block leading-snug">
          {m[key]}
        </Label>
        <Input
          id={id + key}
          type={isDate ? "date" : "text"}
          inputMode={isDate ? undefined : "numeric"}
          min={isDate ? MIN_ISO_DATE : undefined}
          max={isDate ? MAX_ISO_DATE : undefined}
          autoComplete="off"
          dir="ltr"
          className="h-11 min-w-0 tabular-nums md:text-base"
          value={inputs[key]}
          aria-invalid={!!invalid}
          aria-describedby={invalid ? id + "error" : undefined}
          onChange={(e) => setDraft({ ...inputs, [key]: e.target.value })}
        />
      </div>
    )
  }
  const columns = [m.date, m.range, m.count]
  const copy = result
    ? [
        columns.join("\t"),
        ...result.rows.map((r) =>
          [toISODate(r.date), r.pages, r.count].join("\t")
        ),
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!draft} className={panel}>
        <div className="grid grid-cols-2 items-end gap-3">
          {field("first")}
          {field("last")}
        </div>
        <div className="grid items-end gap-3 min-[440px]:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          {field("start")}
          {field("end")}
        </div>
        <fieldset
          aria-describedby={error === "daysError" ? id + "error" : undefined}
        >
          <legend className="mb-2 text-sm font-medium">{m.weekdays}</legend>
          <div className="grid grid-cols-7 gap-1">
            {weekdays.map((day) => {
              const d = Date.UTC(2024, 0, 7 + day)
              const selected = inputs.days.includes(day)
              return (
                <Button
                  key={day}
                  aria-label={long.format(d)}
                  title={long.format(d)}
                  variant={selected ? "default" : "outline"}
                  aria-pressed={selected}
                  className="h-11 min-w-0 px-0 text-xs lg:text-sm"
                  onClick={() =>
                    setDraft({
                      ...inputs,
                      days: selected
                        ? inputs.days.filter((n) => n !== day)
                        : [...inputs.days, day],
                    })
                  }
                >
                  {short.format(d)}
                </Button>
              )
            })}
          </div>
        </fieldset>
        {error && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {error === "dateBounds" ? (
              <bdi dir="ltr">
                {MIN_ISO_DATE} – {MAX_ISO_DATE}
              </bdi>
            ) : (
              m[error]
            )}
          </p>
        )}
        <Button
          className={action + " justify-self-start"}
          variant="outline"
          onClick={() => setDraft(defaults(new Date()))}
        >
          {m.reset}
        </Button>
      </fieldset>
      {!error && (
        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div role="status" className="grid gap-1">
              <h2 className="font-medium">{m.daily}</h2>
              {result && (
                <strong
                  className="justify-self-start text-3xl tabular-nums"
                  dir="ltr"
                >
                  {result.daily}
                </strong>
              )}
            </div>
            {result && (
              <ToolCopyButton
                className={action}
                key={copy}
                value={copy}
                variant="default"
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
            )}
          </div>
          {result ? (
            <>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
                <span>
                  {m.remaining}{" "}
                  <bdi className="font-medium text-foreground">
                    {result.pages}
                  </bdi>
                </span>
                <span>
                  {m.sessions}{" "}
                  <bdi className="font-medium text-foreground">
                    {result.rows.length}
                  </bdi>
                </span>
              </div>
              <div
                className="max-h-72 overflow-auto rounded-lg border"
                role="region"
                aria-label={m.sessions}
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The schedule scrolls independently of the page.
                tabIndex={0}
              >
                <table className="w-full text-start text-sm tabular-nums">
                  <thead className="sticky top-0 bg-muted">
                    <tr>
                      {columns.map((c) => (
                        <th
                          key={c}
                          scope="col"
                          className="p-2 text-start font-medium [overflow-wrap:normal]"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((r) => (
                      <tr key={r.date.getTime()} className="border-t">
                        <td className="p-2">{date.format(r.date)}</td>
                        <td className="p-2">
                          <bdi dir="ltr">{r.pages}</bdi>
                        </td>
                        <td className="p-2">{r.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.prompt}</p>
          )}
        </section>
      )}
    </div>
  )
}
