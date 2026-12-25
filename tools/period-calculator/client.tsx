import { useEffect, useId, useRef, useState } from "react"
import {
  MIN_ISO_DATE,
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
import { estimate } from "./core/periods"
import type english from "./messages/en.json"

export type Messages = typeof english
const defaults = { cycle: "28", duration: "5" }
const field =
  "h-11 min-w-0 font-normal scheme-light md:text-base dark:scheme-dark"

export default function PeriodCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [start, setStart] = useState<string | null>("")
  const [lengths, setLengths] = useState(defaults)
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
  const { invalid, ranges, overflow } = estimate(
    start,
    Number(lengths.cycle),
    Number(lengths.duration),
    today
  )
  const invalidLength = invalid.cycle || invalid.duration
  const dates = new Intl.DateTimeFormat(lang, {
    dateStyle: "long",
    timeZone: "UTC",
    calendar: "gregory",
  })
  const labels = ranges.map(({ from, to }) => dates.formatRange(from, to))
  const copy = labels.join("\n")

  return (
    <ToolPanelCard className="min-w-0 [overflow-wrap:anywhere]">
      <ToolPanelCardContent className="gap-5 sm:p-6">
        <fieldset
          disabled={!today}
          className="grid min-w-0 grid-cols-2 items-end gap-4 md:grid-cols-[1.4fr_1fr_1fr]"
        >
          <label className="col-span-2 grid min-w-0 gap-2 text-sm font-medium md:col-span-1">
            {m.start}
            <Input
              ref={input}
              className={field}
              type="date"
              min={MIN_ISO_DATE}
              max={today}
              dir="ltr"
              autoComplete="off"
              aria-invalid={invalid.start}
              aria-describedby={invalid.start ? id + "-date" : undefined}
              onChange={(e) => setStart(e.currentTarget.value)}
              onBlur={(e) =>
                setStart(
                  e.currentTarget.validity.badInput
                    ? null
                    : e.currentTarget.value
                )
              }
            />
          </label>
          {(["cycle", "duration"] as const).map((key) => (
            <label key={key} className="grid min-w-0 gap-2 text-sm font-medium">
              {m[key]}
              <Input
                className={field}
                type="number"
                min={key === "cycle" ? 2 : 1}
                inputMode="numeric"
                autoComplete="off"
                value={lengths[key]}
                onChange={(e) =>
                  setLengths({ ...lengths, [key]: e.currentTarget.value })
                }
                aria-invalid={invalid[key]}
                aria-describedby={invalid[key] ? id + "-length" : id + "-hint"}
              />
            </label>
          ))}
        </fieldset>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p
            id={id + "-hint"}
            className="min-w-0 flex-[1_1_14rem] text-sm text-muted-foreground"
          >
            {m.hint}
          </p>
          <Button
            variant="ghost"
            className="ms-auto min-h-10"
            size="sm"
            disabled={!today}
            onClick={() => {
              input.current!.value = ""
              setStart("")
              setLengths(defaults)
            }}
          >
            <RotateCcw />
            {m.clear}
          </Button>
        </div>
        <section className="grid min-w-0 gap-3 rounded-xl border bg-muted/40 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-medium">{m.title}</h2>
            {copy && (
              <ToolCopyButton
                key={copy}
                value={copy}
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
                className="h-auto min-h-10 max-w-full whitespace-normal"
              />
            )}
          </div>
          <div
            aria-live="polite"
            aria-atomic="true"
            className="grid min-w-0 gap-3"
          >
            {invalid.start && (
              <p className="text-destructive" id={id + "-date"}>
                {m.dateError}
              </p>
            )}
            {invalidLength && (
              <p className="text-destructive" id={id + "-length"}>
                {overflow ? m.overflow : m.lengthError}
              </p>
            )}
            {!invalid.start && !invalidLength && !copy && (
              <p className="text-muted-foreground">{m.empty}</p>
            )}
            {ranges[0] && (
              <>
                <ol className="grid gap-3">
                  {labels.map((range, i) => (
                    <li
                      key={range}
                      className={
                        i === 0
                          ? "text-xl font-semibold sm:text-2xl"
                          : "border-t pt-3 font-medium"
                      }
                    >
                      <bdi>{range}</bdi>
                    </li>
                  ))}
                </ol>
                {toISODate(ranges[0].from) < today && (
                  <p className="text-sm">{m.past}</p>
                )}
              </>
            )}
          </div>
        </section>
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
