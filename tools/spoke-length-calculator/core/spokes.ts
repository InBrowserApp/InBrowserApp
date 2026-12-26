import { parseDecimalText } from "@workspace/localized-number"

export function example(lang: string) {
  return {
    erd: "600",
    count: "32",
    hole: (2.6).toLocaleString(lang),
    leftPcd: "58",
    leftDistance: "35",
    leftCross: "3",
    rightPcd: "52",
    rightDistance: "18",
    rightCross: "3",
  }
}
export type Field = keyof ReturnType<typeof example>
type ErrorKey =
  | "sizeError"
  | "countError"
  | "holeError"
  | "pcdError"
  | "crossError"

export function calculate(input: Record<Field, string>, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field, error: ErrorKey, valid: (n: number) => boolean) {
    const parsed = parseDecimalText(input[key], lang, { allowGrouping: false })
    if (parsed.kind === "empty") return NaN
    if (parsed.kind === "valid" && !/[eE]/.test(parsed.value)) {
      const n = Number(parsed.value)
      if (valid(n)) return n
    }
    errors[key] = error
    return NaN
  }
  const size = (n: number) => n > 0 && n <= 1000
  const erd = read("erd", "sizeError", size)
  const hole = read("hole", "holeError", (n) => n >= 1 && n <= 5)
  const count = read(
    "count",
    "countError",
    (n) => n >= 8 && n <= 64 && n % 4 === 0
  )
  const max = count ? Math.floor(count / 8) : 8
  // Adjacent hole centers on one flange are a chord one hole pitch apart.
  const pitchFactor = Math.sin((2 * Math.PI) / count)
  function length(side: "left" | "right") {
    const pcd = read(
      `${side}Pcd`,
      "pcdError",
      (n) => size(n) && !(n * pitchFactor <= hole || n + hole >= erd)
    )
    const d = read(`${side}Distance`, "sizeError", size)
    const cross = read(
      `${side}Cross`,
      "crossError",
      (n) => Number.isInteger(n) && n >= 0 && n <= max
    )
    const angle = (4 * Math.PI * cross) / count
    // Hub hole and nipple coordinates, with the axle as the z axis.
    return (
      Math.hypot(
        (erd - pcd * Math.cos(angle)) / 2,
        (pcd * Math.sin(angle)) / 2,
        d
      ) -
      hole / 2
    )
  }
  const left = length("left")
  const right = length("right")
  const result =
    Number.isFinite(left) && Number.isFinite(right)
      ? { left, right, quantity: count / 2 }
      : null
  return { errors, max, result }
}
