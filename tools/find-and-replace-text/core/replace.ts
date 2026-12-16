const limit = 2_000_000

export function preview(
  source: string,
  find: string,
  replace: string,
  matchCase: boolean
) {
  if (!source || !find) return null
  if (source.length > limit) return "large"
  // Limit compiled pattern size only for case-insensitive searches.
  if (!matchCase && find.length > 4096) return "long"
  const pattern = matchCase
    ? find
    : new RegExp(find.replace(/[.*+?^$()|[\]{}\\]/g, "\\$&"), "giu")
  let count = 0
  if (typeof pattern === "string") {
    let start = 0
    while ((start = source.indexOf(pattern, start)) !== -1) {
      count++
      start += pattern.length
    }
  } else {
    while (pattern.test(source)) count++
  }
  // Check expansion before allocating the output. A callback keeps $ tokens literal.
  if (source.length + count * (replace.length - find.length) > limit)
    return "large"
  return { count, text: source.replaceAll(pattern, () => replace) }
}
