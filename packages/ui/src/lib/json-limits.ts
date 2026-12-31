// Check structure before JSON.parse allocates arrays and objects, even in
// ignored metadata. Skip escaped quotes and punctuation inside strings.
export function exceedsJsonLimits(
  text: string,
  maxSeparators = Infinity,
  maxContainers = 500_000
) {
  let depth = 0
  let containers = 0
  let separators = 0
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (c === '"') quoted = !quoted
    else if (quoted) {
      if (c === "\\") i++
    } else if (c === "[" || c === "{") {
      if (++depth > 128 || ++containers > maxContainers) return true
    } else if (c === "]" || c === "}") depth--
    else if (c === "," && ++separators > maxSeparators) return true
  }
  return false
}
