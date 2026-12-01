import { useEffect, useId, useRef, useState } from "react"

import {
  calendarDayDifference,
  MAX_ISO_DATE,
  MIN_ISO_DATE,
  parseISODateInput,
  shiftCalendarDays,
  toISODate,
  toLocalISODate,
} from "@workspace/calendar-date"
import { parseNumber } from "@workspace/localized-number"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"

import { buildSchedule, MAX_SCHEDULE_DAYS, presets } from "./core/schedule"
import type { Preset } from "./core/schedule"
import { RotationEditor } from "./rotation-editor"
import type { DraftBlock, Messages } from "./rotation-editor"
import { SchedulePreview } from "./schedule-preview"

export type { Messages } from "./rotation-editor"

const defaultPreset = "fourOnFourOff"
const dateFields = ["startDate", "endDate"] as const

function makeDraft(
  preset: Preset,
  format: (num: number) => string
): DraftBlock[] {
  return presets[preset].map((block, index) => ({
    id: index,
    shift: block.shift,
    days: format(block.days),
  }))
}

function validDayCount(value: string, lang: string) {
  const parsed = parseNumber(value, lang)
  return parsed.kind === "valid" &&
    Number.isInteger(parsed.value) &&
    parsed.value >= 1 &&
    parsed.value <= MAX_SCHEDULE_DAYS
    ? parsed.value
    : null
}

function RotatingShiftScheduleGenerator({
  lang,
  messages,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const number = new Intl.NumberFormat(lang, { useGrouping: false })
  const limit = new Intl.NumberFormat(lang).format(MAX_SCHEDULE_DAYS)
  const [dates, setDates] = useState({ startDate: "", endDate: "" })
  const [badDates, setBadDates] = useState({ startDate: false, endDate: false })
  const [preset, setPreset] = useState<Preset | "custom">(defaultPreset)
  const [blocks, setBlocks] = useState(() =>
    makeDraft(defaultPreset, number.format)
  )
  const nextId = useRef(blocks.length)
  const [page, setPage] = useState(0)

  useEffect(() => {
    const startDate = toLocalISODate(new Date())
    const start = new Date(startDate + "T00:00:00Z")
    const end = shiftCalendarDays(start, 27) ?? start
    setDates({ startDate, endDate: toISODate(end) })
  }, [])

  const start = parseISODateInput(dates.startDate)
  const end = parseISODateInput(dates.endDate)
  const dayCount =
    start && end && end >= start ? calendarDayDifference(start, end) + 1 : 0
  const startError =
    badDates.startDate || (dates.startDate && !start)
      ? messages.invalidDate
      : undefined
  let endError: string | undefined
  if (badDates.endDate || (dates.endDate && !end))
    endError = messages.invalidDate
  if (start && end && end < start) endError = messages.endBeforeStart
  if (dayCount > MAX_SCHEDULE_DAYS)
    endError = messages.rangeLimit.replace("{max}", limit)

  const evaluatedBlocks = blocks.map((block) => ({
    ...block,
    dayCount: validDayCount(block.days, lang),
  }))
  const [firstBlock, ...laterBlocks] = evaluatedBlocks.flatMap(
    ({ shift, dayCount }) =>
      dayCount === null ? [] : [{ shift, days: dayCount }]
  )
  const schedule =
    start &&
    dayCount > 0 &&
    !endError &&
    firstBlock &&
    laterBlocks.length + 1 === blocks.length
      ? buildSchedule(start, dayCount, [firstBlock, ...laterBlocks])
      : []

  function changePreset(next: Preset | "custom") {
    setPreset(next)
    if (next === "custom") return
    const draft = makeDraft(next, number.format)
    nextId.current = draft.length
    setBlocks(draft)
    setPage(0)
  }

  function editRotation(nextBlocks: DraftBlock[]) {
    setPreset("custom")
    setPage(0)
    setBlocks(nextBlocks)
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="grid content-start gap-5">
        <section className="grid gap-4 rounded-xl border bg-card p-4 sm:p-5">
          <h2 className="font-heading text-lg font-semibold">
            {messages.dateRange}
          </h2>
          <div className="grid gap-3 min-[450px]:grid-cols-2">
            {dateFields.map((field) => {
              const fieldId = `${id}-${field}`
              const error = field === "startDate" ? startError : endError
              return (
                <div className="grid min-w-0 content-start gap-2" key={field}>
                  <Label htmlFor={fieldId}>{messages[field]}</Label>
                  <Input
                    id={fieldId}
                    className="h-10 scheme-light dark:scheme-dark"
                    type="date"
                    min={MIN_ISO_DATE}
                    max={MAX_ISO_DATE}
                    dir="ltr"
                    value={dates[field]}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? fieldId + "-error" : undefined}
                    onChange={(event) => {
                      setDates({ ...dates, [field]: event.currentTarget.value })
                      setBadDates({
                        ...badDates,
                        [field]: event.currentTarget.validity.badInput,
                      })
                      setPage(0)
                    }}
                  />
                  {error && (
                    <p
                      id={fieldId + "-error"}
                      className="text-sm text-destructive"
                    >
                      {error}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <RotationEditor
          messages={messages}
          lang={lang}
          blocks={evaluatedBlocks}
          activePreset={preset}
          formatNumber={number.format}
          daysError={messages.invalidDays.replace("{max}", limit)}
          onPreset={changePreset}
          onUpdate={(id, change) =>
            editRotation(
              blocks.map((block) =>
                block.id === id ? { ...block, ...change } : block
              )
            )
          }
          onAdd={() => {
            const id = nextId.current++
            editRotation([
              ...blocks,
              { id, shift: "off", days: number.format(1) },
            ])
            return id
          }}
          onRemove={(id) =>
            editRotation(blocks.filter((block) => block.id !== id))
          }
        />
      </div>

      <SchedulePreview
        page={page}
        onPage={setPage}
        schedule={schedule}
        messages={messages}
        lang={lang}
      />
    </div>
  )
}

export default RotatingShiftScheduleGenerator
