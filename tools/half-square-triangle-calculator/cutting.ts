import { readCuttingInput } from "@workspace/quilt-cutting"
const yields = { two: 2, four: 4, eight: 8 } as const
export type Method = keyof typeof yields

export function calculate(
  input: { finished: string; needed: string; extra: boolean },
  lang: string
) {
  const { errors, finished, needed } = readCuttingInput(input, lang)
  if (errors.finished || errors.needed) return { errors }

  // All lengths are eighths of an inch. Each finished edge loses ¼″ at both ends.
  const trim = finished + 4
  const target = trim + (input.extra ? 2 : 0)
  const pair = target + 3
  function batch(method: Method, cut: number) {
    const yieldCount = yields[method]
    const each = Math.ceil(needed / yieldCount)
    const made = each * yieldCount
    return { method, cut, each, made, spare: made - needed }
  }
  return {
    errors,
    result: {
      finished,
      needed,
      trim,
      plans: [
        batch("two", pair),
        // Inside the perimeter seam the side spans the diagonal of one unit.
        batch("four", Math.ceil(target * Math.SQRT2) + 4),
        batch("eight", 2 * pair),
      ] as const,
    },
  }
}
