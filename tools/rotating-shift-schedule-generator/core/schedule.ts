import { toISODate } from "@workspace/calendar-date"

export const MAX_SCHEDULE_DAYS = 3_660

export const shiftTypes = [
  "dayShift",
  "eveningShift",
  "nightShift",
  "off",
] as const
export type ShiftType = (typeof shiftTypes)[number]

type Block = {
  shift: ShiftType
  days: number
}
type Rotation = readonly [Block, ...Block[]]
export type ScheduleDay = { date: string; shift: ShiftType }

export const presets = {
  fourOnFourOff: [
    { shift: "dayShift", days: 4 },
    { shift: "off", days: 4 },
  ],
  dayNightOff: [
    { shift: "dayShift", days: 2 },
    { shift: "nightShift", days: 2 },
    { shift: "off", days: 4 },
  ],
  twoTwoThree: [
    { shift: "dayShift", days: 2 },
    { shift: "off", days: 2 },
    { shift: "dayShift", days: 3 },
    { shift: "off", days: 2 },
    { shift: "dayShift", days: 2 },
    { shift: "off", days: 3 },
  ],
} satisfies Record<string, Rotation>

export type Preset = keyof typeof presets

export function buildSchedule(
  start: Date,
  dayCount: number,
  rotation: Rotation
) {
  let block = rotation[0]
  let blockIndex = 0
  let remaining = block.days
  const date = new Date(start)
  const schedule: ScheduleDay[] = []

  for (let index = 0; index < dayCount; index++) {
    schedule.push({ date: toISODate(date), shift: block.shift })
    date.setUTCDate(date.getUTCDate() + 1)
    remaining--
    if (remaining === 0) {
      blockIndex = (blockIndex + 1) % rotation.length
      block = rotation[blockIndex]!
      remaining = block.days
    }
  }

  return schedule
}
