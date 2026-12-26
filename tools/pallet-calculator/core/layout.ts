import { parseDecimalText } from "@workspace/localized-number"

export const example = {
  boxLength: "50",
  boxWidth: "30",
  height: "25",
  deckLength: "120",
  deckWidth: "80",
  stack: "125",
  quantity: "65",
}
export type Field = keyof typeof example
export const fields = Object.keys(example) as Field[]
export type Inputs = Record<Field, string>
export const blank = Object.fromEntries(
  fields.map((key) => [key, ""])
) as Inputs

function layout(length: number, width: number, w: number, h: number) {
  // For a fixed number of rows of one orientation, fill the rest with turned rows.
  const across = Math.floor(length / w)
  const turned = Math.floor(length / h)
  const maxRows = across ? Math.floor(width / h) : 0
  // Keep a uniform layout unless turning rows actually fits more boxes.
  let bestRows = maxRows
  let bestExtra = 0
  let total = maxRows * across
  for (let rows = 0; rows <= maxRows; rows++) {
    const extra = Math.floor((width - rows * h) / w)
    const count = rows * across + extra * turned
    if (count <= total) continue
    total = count
    bestRows = rows
    bestExtra = extra
  }
  const bands = [
    { rows: bestRows, across, w, h, y: 0 },
    { rows: bestExtra, across: turned, w: h, h: w, y: bestRows * h },
  ].filter((band) => band.rows && band.across)
  return { total, bands, length, width }
}

export function calculate(input: Inputs, lang: string) {
  const errors = new Set<Field>()
  const values = {} as Record<Field, number>
  for (const key of fields) {
    const text = input[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) continue
    const parsed = parseDecimalText(
      text,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    const pattern = key === "quantity" ? /^\d{1,9}$/ : /^\d{1,6}(?:\.\d{0,3})?$/
    if (
      parsed.kind !== "valid" ||
      !pattern.test(parsed.value) ||
      Number(parsed.value) <= 0
    ) {
      errors.add(key)
      continue
    }
    // Integer thousandths keep exact fits such as 0.3 / 0.1 on the boundary.
    values[key] = Math.round(
      Number(parsed.value) * (key === "quantity" ? 1 : 1000)
    )
  }
  const {
    boxLength: a,
    boxWidth: b,
    height,
    deckLength: x,
    deckWidth: y,
    stack,
    quantity,
  } = values
  if (errors.size || !a || !b || !height || !x || !y || !stack)
    return { errors, message: "empty" as const }
  const layers = Math.floor(stack / height)
  const fits = (w: number, h: number) => w <= x && h <= y
  const tooMany = (w: number, h: number) =>
    fits(w, h) && (x >= 1001 * w || y >= 1001 * h)
  if (!layers || (!fits(a, b) && !fits(b, a)))
    return { errors, message: "noFit" as const }
  if (layers > 1000 || tooMany(a, b) || tooMany(b, a))
    return { errors, message: "limit" as const }
  const along = layout(x, y, a, b),
    across = layout(y, x, a, b)
  const plan = along.total >= across.total ? along : across
  const capacity = plan.total * layers
  const shipment = quantity
    ? {
        needed: Math.ceil(quantity / capacity),
        last: ((quantity - 1) % capacity) + 1,
      }
    : undefined
  return { errors, plan, capacity, layers, shipment }
}
