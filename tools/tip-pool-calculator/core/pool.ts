import {
  apportion,
  normalizeNumber,
  parseDecimal,
} from "@tool/bill-splitter/split"

export type Participant = { name: string; hours: string; points: string }

function duration(value: string) {
  // 3,000 ticks per hour represent both minutes and thousandths exactly.
  const clock = /^(\d{1,12}):([0-5]\d)$/.exec(normalizeNumber(value))
  if (clock) return BigInt(clock[1]!) * 3000n + BigInt(clock[2]!) * 50n
  const hours = parseDecimal(value, 3)
  return hours === null ? null : hours * 3n
}

export function splitTips(
  pool: string,
  people: Participant[],
  weighted: boolean,
  whole: boolean
) {
  const cents = parseDecimal(pool, 2)
  const total =
    whole && cents !== null ? (cents % 100n ? null : cents / 100n) : cents
  const rows = people.map(({ hours, points }) => {
    const time = duration(hours)
    const rate = weighted ? parseDecimal(points, 3) : 1n
    return {
      hoursError: !!hours.trim() && !time,
      pointsError: !!points.trim() && !rate,
      weight: time && rate ? time * rate : 0n,
    }
  })
  const weights = rows.map((row) => row.weight)
  const payouts =
    total !== null && weights.every(Boolean) ? apportion(total, weights) : null
  return { total, rows, payouts }
}
