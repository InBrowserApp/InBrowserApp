import { readCuttingInput } from "@workspace/quilt-cutting"

export function calculate(
  input: { finished: string; needed: string },
  lang: string
) {
  const { errors, finished: height, needed } = readCuttingInput(input, lang)
  if (errors.finished || errors.needed) return { errors }

  // Eighths of an inch. The finished unit is twice as wide as it is tall.
  const width = height * 2
  const batches = Math.ceil(needed / 4)
  return {
    errors,
    result: {
      height,
      width,
      needed,
      trimHeight: height + 4,
      trimWidth: width + 4,
      batches,
      large: width + 10,
      small: height + 7,
    },
  }
}
