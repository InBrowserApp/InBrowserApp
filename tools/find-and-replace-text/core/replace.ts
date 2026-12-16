const limit = 2_000_000

export function preview(
  source: string,
  find: string,
  replace: string,
  matchCase: boolean
) {
  if (!source || !find) return null
  if (source.length > limit) return "large"
  const ignoreCase = !matchCase && /\p{Cased}/u.test(find)
  // Bound both regex compilation and repeated near-matches on the UI thread.
  if (
    ignoreCase &&
    (find.length > 4096 || find.length * source.length > 128_000_000)
  )
    return "long"
  const pattern = ignoreCase
    ? new RegExp(find.replace(/[.*+?^$()|[\]{}\\]/g, "\\$&"), "giu")
    : find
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
  if (!count) return { count, text: source }
  // Check expansion before allocating the output. A callback keeps $ tokens literal.
  if (source.length + count * (replace.length - find.length) > limit)
    return "large"
  return { count, text: source.replaceAll(pattern, () => replace) }
}
