import { useEffect, useId, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { names, parseYear } from "@workspace/calendar-date/month"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Textarea } from "@workspace/ui/components/ui/textarea"
import {
  ChevronLeft,
  ChevronRight,
  Printer,
  ZoomIn,
  ZoomOut,
} from "@workspace/ui/icons"
import { Sheet } from "./sheet"
import { roster, sessions } from "./core/attendance"
import type english from "./messages/en.json"
import "./sheet.css"

export type Messages = typeof english
const selectClass =
  "h-11 min-w-0 w-full rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function MonthlyAttendanceSheet({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const [date, setDate] = useState<{ year: string; month: number }>()
  useEffect(() => {
    const now = new Date()
    setDate({ year: String(now.getFullYear()), month: now.getMonth() })
  }, [])
  const [selected, setSelected] = useState([
    true,
    true,
    true,
    true,
    true,
    false,
    false,
  ])
  const [title, setTitle] = useState("")
  const [list, setList] = useState("")
  const [paper, setPaper] = useState("a4")
  const [requestedPage, setCurrent] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const { months, weekdays } = useMemo(() => {
    const { months, weekdays } = names(lang)
    return {
      months,
      weekdays: weekdays.map(({ short, full }) => ({
        full,
        short: short.replace(/\.$/, ""),
      })),
    }
  }, [lang])
  const year = parseYear(date?.year ?? "")
  const month = date?.month ?? 0
  const grid = useMemo(
    () => (year ? sessions(year, month, selected, lang) : null),
    [year, month, selected, lang]
  )
  const people = roster(list)
  const heading = title.trim() || m.sheet
  const longTitle = Array.from(heading).length > 48
  const noDays = !selected.includes(true)
  const sheet =
    grid && !longTitle && !noDays && people.names
      ? { grid, rows: people.names, pages: people.pages, weekdays, heading, m }
      : null
  const current = sheet ? Math.min(requestedPage, sheet.pages - 1) : 0
  return (
    <div
      data-tool="monthly-attendance-sheet"
      className="grid min-w-0 items-start gap-5 wrap-anywhere md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
    >
      <div className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 text-sm font-medium sm:p-5">
        <label className="grid gap-2">
          {m.title}
          <Input
            dir="auto"
            className="h-11 font-normal md:text-base"
            value={title}
            autoComplete="off"
            placeholder={m.sheet}
            onChange={(e) => setTitle(e.target.value)}
            aria-invalid={longTitle}
            aria-describedby={longTitle ? id + "title" : undefined}
          />
        </label>
        {longTitle && (
          <p role="alert" id={id + "title"} className="text-destructive">
            {m.longTitle}
          </p>
        )}
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)] items-end gap-3">
          <label className="grid min-w-0 gap-2">
            {m.month}
            <select
              className={selectClass}
              value={month}
              disabled={!date}
              onChange={(e) =>
                setDate({ year: date!.year, month: Number(e.target.value) })
              }
            >
              {months.map((month, i) => (
                <option key={i} value={i}>
                  {month}
                </option>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 gap-2">
            {m.year}
            <Input
              className="h-11 font-normal md:text-base"
              dir="ltr"
              value={date?.year ?? ""}
              disabled={!date}
              inputMode="numeric"
              onChange={(e) => setDate({ month, year: e.target.value })}
              aria-invalid={!!date && !year}
              aria-describedby={date && !year ? id + "year" : undefined}
            />
          </label>
        </div>
        {date && !year ? (
          <p role="alert" id={id + "year"} className="text-destructive">
            {m.invalidYear}
          </p>
        ) : null}
        <fieldset className="min-w-0">
          <legend className="mb-2">{m.days}</legend>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7 md:grid-cols-4 xl:grid-cols-7">
            {selected.map((on, i) => {
              const day = weekdays[(i + 1) % 7]!
              return (
                <Button
                  key={i}
                  aria-label={day.full}
                  title={day.full}
                  aria-pressed={on}
                  className="h-10 min-w-0 px-0"
                  variant={on ? "default" : "outline"}
                  onClick={() =>
                    setSelected(selected.map((v, j) => (j === i ? !v : v)))
                  }
                >
                  {day.short}
                </Button>
              )
            })}
          </div>
          {noDays && (
            <p role="alert" className="mt-2 text-destructive">
              {m.noDays}
            </p>
          )}
        </fieldset>
        <label className="grid min-w-0 gap-2">
          {m.names}
          <Textarea
            dir="auto"
            autoComplete="off"
            spellCheck={false}
            className="h-28 resize-y font-normal md:text-base"
            value={list}
            onChange={(e) => setList(e.target.value)}
            aria-invalid={!!people.error}
            aria-describedby={id + "names"}
          />
        </label>
        <div
          id={id + "names"}
          className="-mt-2 font-normal text-muted-foreground"
        >
          {people.error ? (
            <p role="alert" className="text-destructive">
              {people.error === "longName"
                ? m.longName.replace("{line}", String(people.line))
                : m.tooMany}
            </p>
          ) : (
            m.hint
          )}
        </div>
        <label className="flex items-center justify-between gap-2">
          {m.paper}
          <select
            className={selectClass + " max-w-[55%]"}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option value="a4">A4</option>
            <option value="letter">{m.letter}</option>
          </select>
        </label>
        <Button
          disabled={!sheet}
          onClick={() => window.print()}
          className="h-auto min-h-11 whitespace-normal"
        >
          <Printer />
          {m.print}
        </Button>
        <p className="font-normal text-muted-foreground">{m.printHint}</p>
      </div>
      {sheet && (
        <section
          aria-label={m.preview}
          className="min-w-0 rounded-xl border bg-muted/40 p-3 sm:p-4"
        >
          <div className="mb-3 flex min-h-10 flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold">{m.preview}</h2>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label={zoomed ? m.zoomOut : m.zoomIn}
                onClick={() => setZoomed(!zoomed)}
              >
                {zoomed ? <ZoomOut /> : <ZoomIn />}
              </Button>
              {sheet.pages > 1 && (
                <>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={m.previous}
                    disabled={current === 0}
                    onClick={() => setCurrent(current - 1)}
                  >
                    <ChevronLeft className="rtl:rotate-180" />
                  </Button>
                  <span
                    role="status"
                    dir="ltr"
                    className="text-sm tabular-nums"
                  >
                    {current + 1} / {sheet.pages}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label={m.next}
                    disabled={current === sheet.pages - 1}
                    onClick={() => setCurrent(current + 1)}
                  >
                    <ChevronRight className="rtl:rotate-180" />
                  </Button>
                </>
              )}
            </div>
          </div>
          <div
            key={current}
            className={zoomed ? "max-h-[70vh] overflow-auto" : undefined}
          >
            <div
              className="attendance-paper shadow-sm"
              data-paper={paper}
              style={{ minWidth: zoomed ? "64rem" : undefined }}
            >
              <Sheet {...sheet} index={current} />
            </div>
          </div>
        </section>
      )}
      {sheet &&
        createPortal(
          <div className="attendance-print attendance-paper" data-paper={paper}>
            {Array.from({ length: sheet.pages }, (_, i) => (
              <Sheet {...sheet} index={i} key={i} />
            ))}
          </div>,
          document.body
        )}
    </div>
  )
}
