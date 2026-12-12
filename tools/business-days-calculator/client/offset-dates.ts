import {
  parseISODateInput,
  shiftBusinessDays,
  toISODate,
} from "../core/business-days"

type OffsetOptions = Readonly<{
  baseDate: string
  start: string
  end?: string
  includeStart: boolean
  weekendDays: ReadonlySet<number>
  holidays: ReadonlySet<string>
}>

export function offsetDates(options: OffsetOptions) {
  const { baseDate, start, end, weekendDays } = options
  const date = parseISODateInput(baseDate)
  if (weekendDays.size === 7) return { error: "noWorkingDaysLabel" } as const
  if (!date)
    return { error: baseDate ? "outsideRangeLabel" : undefined } as const

  const min = Number(start)
  const max = Number(end ?? start)
  if (
    !start ||
    end === "" ||
    ![min, max].every((days) => Number.isInteger(days) && days >= 0)
  ) {
    return { error: "invalidDaysLabel" } as const
  }
  if (max < min) return { error: "reversedDaysLabel" } as const

  const from = shiftBusinessDays(date, min, options)
  const to = shiftBusinessDays(date, end === undefined ? -min : max, options)
  return {
    firstDate: from ? toISODate(from) : "",
    secondDate: to ? toISODate(to) : "",
    error: from && to ? undefined : "outsideRangeLabel",
  } as const
}
