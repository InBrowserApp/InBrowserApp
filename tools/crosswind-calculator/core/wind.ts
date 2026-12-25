import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["heading", "from", "speed"] as const
type Field = (typeof fields)[number]
export type Values = Record<Field, string>

function read(text: string, lang: string, max: number) {
  if (!text.trim()) return undefined
  const parsed = parseDecimalText(
    text
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50)),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid" || /e|\.\d{4}/i.test(parsed.value)) return null
  const value = Number(parsed.value)
  return value >= 0 && value <= max ? value : null
}
export function components(heading: number, from: number, speed: number) {
  const angle = Number((from - heading).toFixed(3))
  const rad = (angle * Math.PI) / 180
  // Avoid a false side label for winds exactly on either axis.
  const cross = angle % 180 === 0 ? 0 : speed * Math.sin(rad)
  const along = Math.abs(angle) % 180 === 90 ? 0 : speed * Math.cos(rad)
  return { angle, cross, along }
}
export function calculate(input: Values, lang: string) {
  const heading = read(input.heading, lang, 360)
  const from = read(input.from, lang, 360)
  const speed = read(input.speed, lang, 9999)
  const invalid = fields.filter((k) => ({ heading, from, speed })[k] === null)
  const opposite =
    heading == null
      ? undefined
      : ((heading + 180) % 360).toLocaleString(lang, {
          useGrouping: false,
          maximumFractionDigits: 3,
        })
  const result =
    heading != null && from != null && speed != null
      ? components(heading, from, speed)
      : undefined
  return { invalid, opposite, result }
}
