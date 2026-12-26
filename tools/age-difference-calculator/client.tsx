import { useState, useId, useEffect, useRef } from "react"
import {
  MIN_ISO_DATE,
  calendarDayDifference,
  parseISODateInput,
  toLocalISODate,
} from "@workspace/calendar-date"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { duration } from "./core/difference"
import type english from "./messages/en.json"
export type Messages = typeof english

const blank = { first: "", second: "" }
const example = { first: "2000-01-31", second: "2003-03-02" }
export default function AgeDifferenceCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const second = useRef<HTMLInputElement>(null)
  const [today, setToday] = useState("")
  const [dates, setDates] =
    useState<Record<keyof typeof blank, string | null>>(blank)
  useEffect(() => {
    function update() {
      setToday(toLocalISODate(new Date()))
    }
    update()
    const timer = window.setInterval(update, 60000)
    window.addEventListener("focus", update)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener("focus", update)
    }
  }, [])
  const now = parseISODateInput(today)
  const a = parseISODateInput(dates.first ?? "")
  const b = parseISODateInput(dates.second ?? "")
  const empty = dates.first === "" && dates.second === ""
  const valid = a && b && now && a <= now && b <= now
  const older =
    a && b ? (a < b ? m.firstOlder : a > b ? m.secondOlder : m.same) : ""
  const gap = valid ? duration(a, b, lang) : ""
  const total = valid ? calendarDayDifference(a, b).toLocaleString(lang) : ""
  const copy = valid
    ? [
        older,
        m.gap + " · " + gap.replaceAll("\u00a0", " "),
        m.total + " · " + total,
      ].join("\n")
    : ""
  function errorFor(raw: string | null, date: Date | null) {
    if (raw !== "" && !date) return m.invalid
    return date && now && date > now ? m.future : ""
  }
  const errors = {
    first: errorFor(dates.first, a),
    second: errorFor(dates.second, b),
  }
  function field(key: keyof typeof blank) {
    const error = errors[key]
    return (
      <div className="grid min-w-0 gap-2">
        <Label htmlFor={id + key}>{m[key]}</Label>
        <Input
          ref={key === "first" ? first : second}
          id={id + key}
          className="h-11 min-w-0 scheme-light dark:scheme-dark"
          type="date"
          autoComplete="off"
          dir="ltr"
          min={MIN_ISO_DATE}
          max={today}
          disabled={!now}
          value={dates[key] ?? ""}
          onBlur={({ currentTarget }) =>
            setDates({
              ...dates,
              [key]: currentTarget.validity.badInput
                ? null
                : currentTarget.value,
            })
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : undefined}
          onChange={(e) => setDates({ ...dates, [key]: e.target.value })}
        />
        {error && (
          <p
            id={id + key + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        {field("first")}
        {field("second")}
        <Button
          className="h-auto min-h-11 w-fit max-w-full whitespace-normal"
          variant="outline"
          disabled={!now}
          onClick={() => {
            if (!empty) {
              // Native date controls can retain partial segments while value is empty.
              first.current!.value = ""
              second.current!.value = ""
            }
            setDates(empty ? example : blank)
            first.current?.focus()
          }}
        >
          {empty ? <BookOpen /> : <Eraser />}
          {empty ? m.example : m.clear}
        </Button>
      </div>
      <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-medium">{m.gap}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        </div>
        <output className="grid gap-1" aria-label={m.gap}>
          <span className="text-2xl font-semibold tabular-nums">
            {gap || "—"}
          </span>
          {!errors.first && !errors.second && (
            <span className="text-sm text-muted-foreground">
              {valid ? older : m.empty}
            </span>
          )}
        </output>
        {valid && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              {m.total}
              <bdi className="text-base font-medium tabular-nums">{total}</bdi>
            </div>
            <div className="grid gap-3 border-t pt-4">
              <h3 className="text-sm font-medium">{m.ages}</h3>
              <dl className="grid gap-2 text-sm">
                {[
                  [m.one, duration(a, now, lang)],
                  [m.two, duration(b, now, lang)],
                ].map(([label, value]) => (
                  <div
                    className="flex flex-wrap justify-between gap-1"
                    key={label}
                  >
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </>
        )}
      </section>
    </div>
  )
}
