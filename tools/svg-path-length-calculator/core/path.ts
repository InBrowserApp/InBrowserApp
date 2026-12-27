// SVG path rendering stops at the first error. Reject incomplete data before
// asking the browser for a length so we never measure just the valid prefix.
// https://www.w3.org/TR/SVG2/paths.html#PathDataBNF
const counts: Record<string, number> = {
  M: 2,
  L: 2,
  H: 1,
  V: 1,
  C: 6,
  S: 4,
  Q: 4,
  T: 2,
  A: 7,
  Z: 0,
}
export function validate(path: string) {
  if (path.length > 50000) return "limit"
  const number = /[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?/y
  const flag = /[01]/y
  const space = /[ \t\r\n]*/y
  let i = 0
  function take(pattern: RegExp) {
    pattern.lastIndex = i
    const token = pattern.exec(path)
    if (token) i = pattern.lastIndex
    return token?.[0]
  }
  take(space)
  if (i === path.length) return "empty"
  if (path[i] !== "M" && path[i] !== "m") return "invalid"
  while (i < path.length) {
    const command = path[i++]!.toUpperCase()
    const count = counts[command]
    if (count === undefined) return "invalid"
    take(space)
    if (!count) continue
    // Subsequent groups repeat the command. Arc flags can be adjacent.
    let first = true
    do {
      for (let index = 0; index < count; index++) {
        if (!first && path[i] === ",") {
          i++
          take(space)
        }
        first = false
        const token = take(
          command === "A" && (index === 3 || index === 4) ? flag : number
        )
        if (!token) return "invalid"
        if (Math.abs(Number(token)) > 1e7) return "limit"
        take(space)
      }
    } while (i < path.length && !/[a-z]/i.test(path[i]!))
  }
  // A browser can reject syntactically valid but unusually long numbers.
  if (
    globalThis.CSS?.supports?.("d", 'path("M0 0")') &&
    !CSS.supports("d", 'path("' + path.replace(/[\r\n]/g, " ") + '")')
  )
    return "invalid"
  return undefined
}

export function fit({
  x,
  y,
  width,
  height,
}: Pick<DOMRect, "x" | "y" | "width" | "height">) {
  const size = Math.max(width, height)
  const pad = size * 0.09
  return {
    viewBox: [x - pad, y - pad, width + 2 * pad, height + 2 * pad].join(" "),
    radius: size * 0.023,
  }
}
