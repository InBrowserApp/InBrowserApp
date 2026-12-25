import { useEffect, useId, useRef, useState } from "react"
import {
  MIN_ISO_DATE,
  parseISODateInput,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import { cycleLengths, estimate } from "./core/estimate"
import type english from "./messages/en.json"

export type Messages = typeof english

export default function PregnancyDueDateCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const dateInput = useRef<HTMLInputElement>(null)
  // A partial native date has the same empty value as a cleared field.
  const [period, setPeriod] = useState<string | null>("")
  const [cycle, setCycle] = useState(28)
  const [today, setToday] = useState("")
  useEffect(() => {
    const refresh = () => setToday(toLocalISODate(new Date()))
    refresh()
    const timer = window.setInterval(refresh, 60_000)
    window.addEventListener("focus", refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener("focus", refresh)
    }
  }, [])
  const localDay = parseISODateInput(today)
  const result = localDay && estimate(period ?? "", cycle, localDay)
  const age = result?.age
  const invalid = period !== "" && !result
  const dueISO = result ? toISODate(result.due) : ""
  const dates = new Intl.DateTimeFormat(lang, {
    dateStyle: "long",
    timeZone: "UTC",
    calendar: "gregory",
  })
  return (
    <ToolPanelCard className="min-w-0 [overflow-wrap:anywhere]">
      <ToolPanelCardContent className="gap-5 sm:p-6">
        <div className="grid items-end gap-4 sm:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.period}
            <Input
              type="date"
              dir="ltr"
              className="h-11 min-w-0 font-normal scheme-light md:text-base dark:scheme-dark"
              min={MIN_ISO_DATE}
              max={today}
              ref={dateInput}
              onBlur={(event) => {
                const field = event.currentTarget
                setPeriod(field.validity.badInput ? null : field.value)
              }}
              disabled={!localDay}
              autoComplete="off"
              aria-invalid={invalid}
              aria-describedby={invalid ? id : undefined}
              onChange={(event) => setPeriod(event.currentTarget.value)}
            />
          </label>
          <label className="grid min-w-0 gap-2 text-sm font-medium">
            {m.cycle}
            <select
              value={cycle}
              onChange={(event) => setCycle(Number(event.currentTarget.value))}
              disabled={!localDay}
              className="h-11 rounded-md border border-input bg-background px-3 text-base font-normal dark:scheme-dark"
              aria-describedby={id + "-hint"}
            >
              {cycleLengths.map((days) => (
                <option key={days} value={days}>
                  {days.toLocaleString(lang)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p
            id={id + "-hint"}
            className="min-w-0 flex-[1_1_11rem] text-sm text-muted-foreground"
          >
            {m.hint}
          </p>
          <Button
            variant="ghost"
            className="ms-auto min-h-10"
            size="sm"
            disabled={!localDay}
            onClick={() => {
              dateInput.current!.value = ""
              setPeriod("")
              setCycle(28)
            }}
          >
            <RotateCcw />
            {m.clear}
          </Button>
        </div>
        <div className="grid min-w-0 gap-4 rounded-xl border bg-muted/40 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div aria-live="polite" aria-atomic="true" className="min-w-0">
              <p className="text-sm font-medium text-muted-foreground">
                {m.due}
              </p>
              {result ? (
                <time
                  dateTime={dueISO}
                  className="mt-1 block text-2xl font-semibold"
                >
                  {dates.format(result.due)}
                </time>
              ) : (
                <p
                  id={id}
                  className={invalid ? "mt-1 text-destructive" : "mt-1"}
                >
                  {invalid ? m.error : m.empty}
                </p>
              )}
            </div>
            {result && (
              <ToolCopyButton
                key={dueISO}
                value={dueISO}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className="h-auto min-h-10 max-w-full whitespace-normal"
              />
            )}
          </div>
          {localDay && age && (
            <div className="grid items-center gap-3 border-t pt-4 sm:grid-cols-2">
              <div>
                <p className="font-medium">{m.age}</p>
                <time
                  dateTime={today}
                  className="text-sm text-muted-foreground"
                >
                  {dates.format(localDay)}
                </time>
              </div>
              <dl className="grid grid-cols-2 gap-3">
                {(["weeks", "days"] as const).map((unit) => (
                  <div key={unit} className="flex flex-col">
                    <dt className="flex-1 text-sm text-muted-foreground">
                      {m[unit]}
                    </dt>
                    <dd className="text-xl font-semibold">
                      {age[unit].toLocaleString(lang)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
