import { useEffect, useId, useState } from "react"

import { toLocalISODate } from "@workspace/calendar-date"
import { parseNumber } from "@workspace/localized-number"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/ui/tabs"

import {
  getLunarMonths,
  gregorianToLunar,
  lunarToGregorian,
  MAX_GREGORIAN_DATE,
  MAX_LUNAR_YEAR,
  MIN_GREGORIAN_DATE,
  MIN_LUNAR_YEAR,
} from "./core/calendar"
import type { LunarDate } from "./core/calendar"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const directions = ["toLunar", "toGregorian"] as const
type Direction = (typeof directions)[number]

const selectClass =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50 md:text-sm dark:scheme-dark"

function LunarCalendarConverter({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const direction = lang === "ar" || lang === "he" ? "rtl" : "ltr"
  const number = new Intl.NumberFormat(lang, { useGrouping: false })
  const dateFormat = new Intl.DateTimeFormat(lang, {
    calendar: "gregory",
    dateStyle: "long",
    timeZone: "UTC",
  })
  const [mode, setMode] = useState<Direction>("toLunar")
  const [gregorian, setGregorian] = useState("")
  const [lunarDraft, setLunarDraft] = useState({ year: "", month: 1, day: 1 })

  useEffect(() => {
    setGregorian(toLocalISODate(new Date()))
  }, [])

  const toLunar = mode === "toLunar"
  const lunarResult = toLunar ? gregorianToLunar(gregorian) : null
  const parsedYear = toLunar ? null : parseNumber(lunarDraft.year, lang)
  const year = parsedYear?.kind === "valid" ? parsedYear.value : NaN
  const months = toLunar ? [] : getLunarMonths(year)
  const selectedMonth =
    months.find(({ month }) => month === lunarDraft.month) ??
    months.find(({ month }) => month === Math.abs(lunarDraft.month))
  const selectedDay = selectedMonth
    ? Math.min(lunarDraft.day, selectedMonth.days)
    : 1
  const gregorianResult = selectedMonth
    ? lunarToGregorian({ year, month: selectedMonth.month, day: selectedDay })
    : null

  function monthLabel(month: number) {
    const template = month < 0 ? messages.leapMonth : messages.monthNumber
    return template.replace("{month}", number.format(Math.abs(month)))
  }

  function formatLunar({ year, month, day }: LunarDate) {
    return messages.lunarDateTemplate
      .replace("{year}", number.format(year))
      .replace("{month}", monthLabel(month))
      .replace("{day}", number.format(day))
  }

  function formatGregorian(value: string) {
    return dateFormat.format(new Date(value + "T00:00:00Z"))
  }

  function switchMode(value: string) {
    if (value === "toGregorian" && lunarResult) {
      setLunarDraft({ ...lunarResult, year: number.format(lunarResult.year) })
    } else if (value === "toLunar" && gregorianResult) {
      setGregorian(gregorianResult)
    }
    setMode(value === "toGregorian" ? "toGregorian" : "toLunar")
  }

  const resultLabel = toLunar ? messages.lunarDate : messages.gregorianDate
  const copyValue = lunarResult ? formatLunar(lunarResult) : gregorianResult
  const dateInvalid = gregorian !== "" && lunarResult === null
  const yearInvalid = lunarDraft.year.trim() !== "" && months.length === 0

  const panel = (
    <>
      {toLunar ? (
        <div className="grid min-w-0 content-start gap-2">
          <Label htmlFor={id + "-date"}>{messages.gregorianDate}</Label>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              id={id + "-date"}
              className="h-11 flex-1 basis-36 scheme-light dark:scheme-dark"
              dir="ltr"
              type="date"
              min={MIN_GREGORIAN_DATE}
              max={MAX_GREGORIAN_DATE}
              value={gregorian}
              aria-invalid={dateInvalid || undefined}
              aria-describedby={id + "-range"}
              onChange={(event) => setGregorian(event.currentTarget.value)}
            />
            <Button
              type="button"
              variant="outline"
              className="h-11"
              onClick={() => setGregorian(toLocalISODate(new Date()))}
            >
              {messages.today}
            </Button>
          </div>
          <p
            id={id + "-range"}
            className={
              dateInvalid ? "text-destructive" : "text-muted-foreground"
            }
          >
            {messages.gregorianRange
              .replace("{start}", formatGregorian(MIN_GREGORIAN_DATE))
              .replace("{end}", formatGregorian(MAX_GREGORIAN_DATE))}
          </p>
        </div>
      ) : (
        <div className="grid min-w-0 content-start gap-2">
          <div className="grid gap-3 min-[400px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_minmax(0,1fr)]">
            <div className="col-span-full grid min-w-0 content-start gap-2 sm:col-span-1">
              <Label htmlFor={id + "-year"}>{messages.year}</Label>
              <Input
                id={id + "-year"}
                className="h-11"
                dir="ltr"
                inputMode="numeric"
                value={lunarDraft.year}
                aria-invalid={yearInvalid || undefined}
                aria-describedby={id + "-year-range"}
                onChange={(event) =>
                  setLunarDraft({
                    ...lunarDraft,
                    year: event.currentTarget.value,
                  })
                }
              />
            </div>
            <div className="grid min-w-0 content-start gap-2">
              <Label htmlFor={id + "-month"}>{messages.month}</Label>
              <select
                id={id + "-month"}
                className={selectClass}
                disabled={!selectedMonth}
                value={selectedMonth?.month ?? ""}
                onChange={(event) => {
                  setLunarDraft({
                    ...lunarDraft,
                    month: Number(event.currentTarget.value),
                    day: selectedDay,
                  })
                }}
              >
                {months.map(({ month }) => (
                  <option key={month} value={month}>
                    {monthLabel(month)}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid min-w-0 content-start gap-2">
              <Label htmlFor={id + "-day"}>{messages.day}</Label>
              <select
                id={id + "-day"}
                className={selectClass}
                disabled={!selectedMonth}
                value={selectedMonth ? selectedDay : ""}
                onChange={(event) =>
                  setLunarDraft({
                    ...lunarDraft,
                    day: Number(event.currentTarget.value),
                  })
                }
              >
                {Array.from(
                  { length: selectedMonth?.days ?? 0 },
                  (_, index) => (
                    <option key={index + 1} value={index + 1}>
                      {number.format(index + 1)}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
          <p
            id={id + "-year-range"}
            className={
              yearInvalid ? "text-destructive" : "text-muted-foreground"
            }
          >
            {messages.yearRange
              .replace("{start}", number.format(MIN_LUNAR_YEAR))
              .replace("{end}", number.format(MAX_LUNAR_YEAR))}
          </p>
        </div>
      )}

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/40 p-4">
        <div className="min-w-0">
          <p className="font-medium text-muted-foreground">{resultLabel}</p>
          <output
            aria-label={resultLabel}
            className="mt-1 block text-xl font-semibold tabular-nums sm:text-2xl"
          >
            {gregorianResult
              ? formatGregorian(gregorianResult)
              : (copyValue ?? "—")}
          </output>
          {gregorianResult && (
            <bdi className="mt-1 block text-muted-foreground tabular-nums">
              {gregorianResult}
            </bdi>
          )}
        </div>
        <ToolCopyButton
          value={copyValue ?? ""}
          copyLabel={messages.copy}
          copiedLabel={messages.copied}
          disabled={!copyValue}
          variant="ghost"
        />
      </div>
    </>
  )

  return (
    <Tabs
      value={mode}
      onValueChange={switchMode}
      dir={direction}
      className="gap-3"
    >
      <TabsList className="grid w-full grid-cols-2 group-data-[orientation=horizontal]/tabs:h-auto">
        {directions.map((value) => (
          <TabsTrigger
            key={value}
            value={value}
            className="min-h-10 min-w-0 py-2 text-center whitespace-normal data-[state=active]:font-semibold"
          >
            {messages[value]}
          </TabsTrigger>
        ))}
      </TabsList>
      {directions.map((value) => (
        <TabsContent
          key={value}
          value={value}
          tabIndex={-1}
          className="grid gap-5 rounded-xl border bg-card p-4 sm:p-6 lg:grid-cols-2"
        >
          {value === mode && panel}
        </TabsContent>
      ))}
    </Tabs>
  )
}

export default LunarCalendarConverter
