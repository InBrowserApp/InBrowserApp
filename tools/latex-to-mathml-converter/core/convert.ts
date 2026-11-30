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
    const markup = temml.renderToString(formula, {
      displayMode: display,
      xml: true,
      throwOnError: true,
      trust: false,
      wrap: "none",
      macros: {},
    })
    // A standalone formula has no document targets for \ref or \eqref.
    if (!markup.startsWith("<math ") || /<a[\s>]/.test(markup)) {
      return { state: "invalid", display }
    }
    // Materialize the numbers and cell alignment that Temml's CSS adds in a page.
    let number = 0
    const mathml = markup
      .replaceAll('<span class="tml-eqn"></span>', () => `(${++number})`)
      .replace(
        /(<mtd class="tml-(left|right)" style=")/g,
        (_, start, align) => start + `text-align:${align};`
      )
    return { state: "converted", display, mathml }
  } catch {
    return { state: "invalid", display }
  }
}
