import temml from "temml"

const delimiters = [
  { start: "$$", end: "$$", display: true },
  { start: "\\[", end: "\\]", display: true },
  { start: "\\(", end: "\\)", display: false },
  { start: "$", end: "$", display: false },
]

type Result =
  | { state: "empty" | "invalid"; display: boolean }
  | { state: "converted"; display: boolean; mathml: string }

export function convertFormula(
  source: string,
  displayOverride: boolean | null = null
): Result {
  const text = source.trim()
  const delimiter = delimiters.find(
    ({ start, end }) =>
      text.startsWith(start) &&
      text.endsWith(end) &&
      text.length >= start.length + end.length
  )
  const formula = delimiter
    ? text.slice(delimiter.start.length, -delimiter.end.length).trim()
    : text
  const display = displayOverride ?? delimiter?.display ?? true
  if (!formula) return { state: "empty", display }

  try {
    const mathml = temml.renderToString(formula, {
      displayMode: display,
      xml: true,
      throwOnError: true,
      trust: false,
      wrap: "none",
      macros: {},
    })
    return { state: "converted", display, mathml }
  } catch {
    return { state: "invalid", display }
  }
}
