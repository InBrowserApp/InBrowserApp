import { parseDecimalText } from "@workspace/localized-number"
import { apportion, parseDecimal } from "@tool/bill-splitter/split"

export type Room = { name: string; area: string; people: number }

export function splitRent(
  rent: string,
  common: string,
  rooms: Room[],
  lang = "en"
) {
  function read(value: string, precision: 2 | 3) {
    const parsed = parseDecimalText(
      value.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang
    )
    return parsed.kind === "valid"
      ? parseDecimal(parsed.value, precision)
      : null
  }
  const cents = read(rent, 2)
  const shared = read(common, 3)
  const areas = rooms.map((room) => read(room.area, 3))
  const errors = {
    rent: !!rent.trim() && !cents,
    common: !!common.trim() && shared === null,
    areas: areas.map((area, i) => !!rooms[i]!.area.trim() && !area),
  }
  if (!cents || shared === null || !areas.every(Boolean)) return { errors }

  // Scale every person's share of floor space by the same denominator.
  const count = BigInt(rooms.reduce((sum, r) => sum + r.people, 0))
  const scale = rooms.reduce((n, r) => n * BigInt(r.people), 1n)
  const weights = rooms.flatMap(({ people }, i) => {
    const weight = shared * scale + areas[i]! * count * (scale / BigInt(people))
    return Array<bigint>(people).fill(weight)
  })
  const amounts = apportion(cents, weights)
  let offset = 0
  const shares = rooms.map(({ people }) => {
    const residents = amounts.slice(offset, offset + people)
    offset += people
    return { residents, total: residents.reduce((sum, n) => sum + n, 0n) }
  })
  const totalWeight = weights.reduce((a, b) => a + b)
  const rounded = weights.some((w) => (w * cents) % totalWeight !== 0n)
  return { errors, shares, cents, rounded }
}
