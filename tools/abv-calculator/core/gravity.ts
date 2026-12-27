import { gravity } from "@workspace/brewing"
export function calculate(original: string, final: string, lang: string) {
  const og = gravity(original, lang)
  const fg = gravity(final, lang)
  const originalError = og !== undefined && !(og > 10000 && og <= 13000)
  const finalError = fg !== undefined && !(fg >= 9000 && fg <= 13000)
  const order =
    og !== undefined &&
    fg !== undefined &&
    !originalError &&
    !finalError &&
    fg > og
  if (!og || !fg || originalError || finalError || order)
    return { originalError, finalError, order }
  const drop = og - fg
  return {
    originalError,
    finalError,
    order,
    result: {
      og: og / 10000,
      fg: fg / 10000,
      abv: Math.round((drop * 13125) / 10000) / 100,
      attenuation: Math.round((drop * 1000) / (og - 10000)) / 10,
    },
  }
}
