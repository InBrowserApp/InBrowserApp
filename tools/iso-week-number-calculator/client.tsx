import { useEffect, useId, useState } from "react"

import {
  MAX_ISO_DATE,
  MIN_ISO_DATE,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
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
  isoWeekCode,
  isoWeekFromDate,
  isoWeekRange,
  isoWeeksInYear,
} from "./core/iso-week"
import type englishMessages from "./messages/en.json"

export type Messages = typeof englishMessages

const modes = ["dateToWeek", "weekToDates"] as const
type Mode = (typeof modes)[number]

function enteredNumber(value: string, lang: string) {
  const result = parseNumber(value, lang)
  return result.kind === "valid" ? result.value : NaN
}

function today() {
  return toLocalISODate(new Date())
}

function IsoWeekNumberCalculator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const dir = lang === "ar" || lang === "he" ? "rtl" : "ltr"
  const [mode, setMode] = useState<Mode>("dateToWeek")
  const [dateInput, setDateInput] = useState({ value: "", badInput: false })
  const [weekDraft, setWeekDraft] = useState<{
    year: string
    week: string
  } | null>(null)
  const number = new Intl.NumberFormat(lang, { useGrouping: false })
  const dateRange = new Intl.DateTimeFormat(lang, {
    dateStyle: "long",
    calendar: "gregory",
    timeZone: "UTC",
  })

  useEffect(() => setDateInput({ value: today(), badInput: false }), [])

  const dateMode = mode === "dateToWeek"
  const fromDate = isoWeekFromDate(dateInput.value)
  const draft = weekDraft ?? {
    year: fromDate ? number.format(fromDate.year) : "",
    week: fromDate ? number.format(fromDate.week) : "",
  }
  const year = enteredNumber(draft.year, lang)
  const week = enteredNumber(draft.week, lang)
  const maxWeeks = isoWeeksInYear(year)
  const fromWeek = isoWeekRange(year, week)
  const result = dateMode ? fromDate : fromWeek
  const code = result ? isoWeekCode(result.year, result.week) : ""
  const invalidDate =
    dateInput.badInput || (dateInput.value !== "" && fromDate === null)
  const dateError =
    dateInput.value.length > MAX_ISO_DATE.length ||
    (dateInput.value && dateInput.value < MIN_ISO_DATE)
      ? messages.invalidYear
      : messages.invalidDate
  const invalidYear = draft.year.trim() !== "" && maxWeeks === null
  const invalidWeek =
    draft.week.trim() !== "" && maxWeeks !== null && fromWeek === null

  function enterDate(value: string, badInput = false) {
    setDateInput({ value, badInput })
    if (isoWeekFromDate(value)) setWeekDraft(null)
  }

  function switchMode(value: string) {
    const next = value === "weekToDates" ? "weekToDates" : "dateToWeek"
    if (
      next === "dateToWeek" &&
      fromWeek &&
      (fromDate?.year !== fromWeek.year || fromDate.week !== fromWeek.week)
    ) {
      setDateInput({ value: toISODate(fromWeek.start), badInput: false })
    }
    setMode(next)
  }

  const panel = (
    <>
      {dateMode ? (
        <div className="grid min-w-0 content-start gap-2">
          <Label htmlFor={id + "-date"}>{messages.date}</Label>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              id={id + "-date"}
              className="h-11 flex-1 basis-36 scheme-light dark:scheme-dark"
              dir="ltr"
              type="date"
              min={MIN_ISO_DATE}
              max={MAX_ISO_DATE}
              value={dateInput.value}
              aria-invalid={invalidDate || undefined}
              aria-describedby={invalidDate ? id + "-date-error" : undefined}
              onChange={(event) =>
                enterDate(
                  event.currentTarget.value,
                  event.currentTarget.validity.badInput
                )
              }
            />
            <Button
              type="button"
              variant="outline"
              className="h-11"
              onClick={() => enterDate(today())}
            >
              {messages.today}
            </Button>
          </div>
          {invalidDate && (
            <p id={id + "-date-error"} className="text-destructive">
              {dateError}
            </p>
          )}
        </div>
      ) : (
        <div className="grid content-start gap-4 sm:grid-cols-2">
          <div className="grid min-w-0 content-start gap-2">
            <Label htmlFor={id + "-year"}>{messages.weekYear}</Label>
            <Input
              id={id + "-year"}
              className="h-11"
              dir="ltr"
              inputMode="numeric"
              value={draft.year}
              aria-invalid={invalidYear || undefined}
              aria-describedby={invalidYear ? id + "-year-error" : undefined}
              onChange={(event) =>
                setWeekDraft({ ...draft, year: event.currentTarget.value })
              }
            />
            {invalidYear && (
              <p id={id + "-year-error"} className="text-destructive">
                {messages.invalidYear}
              </p>
            )}
          </div>
          <div className="grid min-w-0 content-start gap-2">
            <Label htmlFor={id + "-week"}>{messages.week}</Label>
            <Input
              id={id + "-week"}
              className="h-11"
              dir="ltr"
              inputMode="numeric"
              value={draft.week}
              aria-invalid={invalidWeek || undefined}
              aria-describedby={
                maxWeeks === null ? undefined : id + "-week-hint"
              }
              onChange={(event) =>
                setWeekDraft({ ...draft, week: event.currentTarget.value })
              }
            />
            {maxWeeks !== null && (
              <p
                id={id + "-week-hint"}
                className={
                  invalidWeek ? "text-destructive" : "text-muted-foreground"
                }
              >
                {invalidWeek ? (
                  messages.weekLimit.replace("{max}", number.format(maxWeeks))
                ) : (
                  <bdi dir="ltr">
                    {number.format(1)}–{number.format(maxWeeks)}
                  </bdi>
                )}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-wrap items-start justify-between gap-3 rounded-lg border bg-muted/40 p-4">
        <div className="min-w-0">
          <p className="font-medium text-muted-foreground">
            {messages.isoWeek}
          </p>
          <output aria-label={messages.isoWeek} className="mt-1 block">
            <bdi className="text-xl font-semibold tabular-nums sm:text-2xl">
              {code || "—"}
            </bdi>
            {result && (
              <>
                <span className="mt-2 block text-muted-foreground">
                  {messages.weekRange}
                </span>
                <span className="mt-1 block">
                  {dateRange.formatRange(result.start, result.end)}
                </span>
              </>
            )}
          </output>
        </div>
        <ToolCopyButton
          value={code}
          copyLabel={messages.copy}
          copiedLabel={messages.copied}
          disabled={!code}
          variant="ghost"
        />
      </div>
    </>
  )

  return (
    <Tabs value={mode} onValueChange={switchMode} dir={dir} className="gap-3">
      <TabsList
        aria-label={messages.direction}
        className="grid w-full grid-cols-2 group-data-[orientation=horizontal]/tabs:h-auto"
      >
        {modes.map((value) => (
          <TabsTrigger
            key={value}
            value={value}
            className="min-h-10 min-w-0 py-2 text-center whitespace-normal data-[state=active]:font-semibold"
          >
            {messages[value]}
          </TabsTrigger>
        ))}
      </TabsList>
      {modes.map((value) => (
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

export default IsoWeekNumberCalculator
