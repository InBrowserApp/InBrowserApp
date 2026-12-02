import { writeCsv } from "@workspace/record-csv"
import type { Plan, Slot } from "./core/plan"
import type { Messages } from "./messages"

const pad = (number: number) => String(number).padStart(2, "0")

export function timeFromStart(minutes: number) {
  return `+${Math.floor(minutes / 60)}:${pad(minutes % 60)}`
}

export function dateAt(start: number, offset: number) {
  return new Date(start + offset * 60_000)
}

function localTime(date: Date) {
  const day = [
    String(date.getFullYear()).padStart(4, "0"),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ].join("-")
  return `${day} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function parseStart(value: string) {
  const date = new Date(value)
  return localTime(date).replace(" ", "T") === value ? date.valueOf() : null
}

export function changesClockOffset(plan: Plan) {
  const { start } = plan
  if (start === null) return false
  const initialOffset = new Date(start).getTimezoneOffset()
  return plan.rounds.some((round) =>
    round.matches.some(({ startMinute, endMinute }) =>
      [startMinute, endMinute].some(
        (minute) => dateAt(start, minute).getTimezoneOffset() !== initialOffset
      )
    )
  )
}

function csvTime(date: Date, includeOffset: boolean) {
  const clock = localTime(date)
  if (!includeOffset) return clock
  const offset = -date.getTimezoneOffset()
  const minutes = Math.abs(offset)
  const sign = offset < 0 ? "-" : "+"
  return `${clock} ${sign}${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`
}

export function slotLabel(slot: Slot, m: Messages) {
  return "name" in slot
    ? slot.name
    : m.winner.replace("{match}", String(slot.winnerOf))
}

export function scheduleCsv(plan: Plan, m: Messages) {
  const { start } = plan
  const includeOffset = changesClockOffset(plan)
  const headings = [
    m.roundColumn,
    m.matchColumn,
    m.sideA,
    m.sideB,
    m.areaColumn,
  ]
  headings.push(
    ...(start === null ? [m.offset, m.matchLength] : [m.start, m.end])
  )
  const rows = plan.rounds.flatMap((round) =>
    round.matches.map((match) => [
      round.number,
      match.number,
      slotLabel(match.first, m),
      slotLabel(match.second, m),
      match.area,
      ...(start === null
        ? [match.startMinute, match.endMinute - match.startMinute]
        : [
            csvTime(dateAt(start, match.startMinute), includeOffset),
            csvTime(dateAt(start, match.endMinute), includeOffset),
          ]),
    ])
  )
  return writeCsv(headings, rows)
}
