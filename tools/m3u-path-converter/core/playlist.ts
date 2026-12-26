export const limit = 1024 * 1024
export type Options = { from: string; to: string; slash: "/" | "\\" }

function uri(path: string) {
  return (
    /^[a-z][a-z\d+.-]*:/i.test(path) && !/^[a-z]:[\\/](?![\\/])/i.test(path)
  )
}
function prefix(path: string) {
  const value = path.replaceAll("\\", "/")
  return value.endsWith("/") ? value : value + "/"
}

export function convert(source: string, options: Options) {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  if (!source.trim()) return null
  if (source.includes("\0")) return { error: "failed" } as const
  const lines = source.replace(/^\uFEFF/, "").split(/\r\n?|\n/)
  if (lines.at(-1) === "") lines.pop()
  if (lines.length > 20000) return { error: "large" } as const
  if (lines.some((line) => /^#EXT-X-/i.test(line.trimStart())))
    return { error: "hls" } as const
  const from = options.from.trim()
  const to = options.to.trim()
  const start = from ? prefix(from) : ""
  const target = from ? prefix(to || ".") : ""
  if (
    (!from && to) ||
    [from, to].some(
      (p) =>
        p.startsWith("#") ||
        /[\p{Cc}]/u.test(p) ||
        (uri(p) && !/^[a-z]:$/i.test(p))
    )
  )
    return { error: "invalid" } as const
  let paths = 0,
    changed = 0,
    matches = 0,
    size = 0
  for (const [i, line] of lines.entries()) {
    const value = line.trim()
    if (!value || value.startsWith("#") || uri(value)) continue
    paths++
    const path = value.replaceAll("\\", "/")
    if (
      !path.startsWith(start) ||
      path === start ||
      (start === "/" && path.startsWith("//"))
    )
      continue
    matches++
    const mapped = target + path.slice(start.length)
    size += mapped.length
    if (size > 4 * limit) return { error: "large" } as const
    const result = options.slash === "/" ? mapped : mapped.replaceAll("/", "\\")
    if (result !== value) {
      lines[i] = line.replace(value, () => result)
      changed++
    }
  }
  if (!paths) return { error: "format" } as const
  if (!matches) return { error: "noMatch" } as const
  const eol = options.slash === "/" ? "\n" : "\r\n"
  const text = lines.join(eol) + eol
  if (new TextEncoder().encode(text).length > 4 * limit)
    return { error: "large" } as const
  return { paths, changed, text }
}
