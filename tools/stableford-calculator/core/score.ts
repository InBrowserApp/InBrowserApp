export type Size = 9 | 18
export type Hole = { par: number; index: string; gross: string }
export type Card = { handicap: string; plus: boolean; holes: Hole[] }
type Round = { size: Size; 9: Card; 18: Card }

export function card(size: Size, example = false): Card {
  return {
    handicap: example ? String(size + 2) : "0",
    plus: false,
    holes: Array.from({ length: size }, (_, i) => ({
      par: example ? [4, 4, 3, 5, 4, 4, 3, 5, 4][i % 9]! : 4,
      index: example ? String(((i * 5 + 1) % size) + 1) : "",
      gross: example ? (["6", "5", "0", "5"][i] ?? "") : "",
    })),
  }
}

function valid(value: Card, size: Size) {
  return (
    typeof value?.handicap === "string" &&
    typeof value.plus === "boolean" &&
    Array.isArray(value.holes) &&
    value.holes.length === size &&
    value.holes.every(
      (hole) =>
        [2, 3, 4, 5, 6].includes(hole?.par) &&
        typeof hole.index === "string" &&
        typeof hole.gross === "string"
    )
  )
}
export const initial: Round = { size: 18, 9: card(9), 18: card(18) }
export function restore(text: string | null): Round {
  if (text) {
    const value = JSON.parse(text)
    if (
      (value?.size === 9 || value?.size === 18) &&
      valid(value[9], 9) &&
      valid(value[18], 18)
    )
      return value
  }
  return initial
}

const digits = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९０１２３４５６７８９๐๑๒๓๔๕๖๗๘๙"
export function normalize(value: string) {
  return value
    .trim()
    .replace(/[٠-٩۰-۹०-९０-９๐-๙]/g, (d) => String(digits.indexOf(d) % 10))
}

export function score({ handicap, plus, holes }: Card) {
  const size = holes.length
  const handicapError = !/^\d{1,2}$/.test(handicap)
  const amount = handicapError ? 0 : Number(handicap)
  const remainder = amount % size
  const needsIndex = remainder > 0
  const rows = holes.map(({ par, gross, index }) => {
    const scoreError = !!gross && !/^\d{1,2}$/.test(gross)
    const pickup = !!gross && Number(gross) === 0
    const rank = Number(index)
    const indexError =
      needsIndex &&
      (index
        ? !/^\d{1,2}$/.test(index) ||
          rank < 1 ||
          rank > size ||
          holes.filter((h) => Number(h.index) === rank).length > 1
        : !!gross && !pickup)
    const extra = plus ? rank > size - remainder : rank <= remainder
    const strokes =
      handicapError || indexError || (needsIndex && !index)
        ? undefined
        : (plus ? -1 : 1) *
          (Math.floor(amount / size) + Number(needsIndex && extra))
    const net =
      gross && !scoreError && !pickup && strokes !== undefined
        ? Number(gross) - strokes
        : undefined
    const points =
      pickup && !scoreError
        ? 0
        : net === undefined
          ? undefined
          : Math.max(0, Math.min(6, 2 + par - net))
    return { indexError, scoreError, strokes, net, points, pickup }
  })
  const indexError = rows.some((row) => row.indexError)
  const scoreError = rows.some((row) => row.scoreError)
  const played = rows.filter((row) => row.points !== undefined).length
  const total =
    handicapError || indexError || scoreError
      ? undefined
      : rows.reduce((sum, row) => sum + (row.points ?? 0), 0)
  return {
    adjusted: amount > 0,
    handicapError,
    needsIndex,
    rows,
    indexError,
    scoreError,
    played,
    total,
  }
}
