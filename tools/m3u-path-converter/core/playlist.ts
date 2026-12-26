export const limit = 1024 * 1024
export type Options = { from: string; to: string; slash: "/" | "\\" }

function uri(path: string) {
  return /^[a-z][a-z\d+.-]*:/i.test(path) && !/^[a-z]:(?!\/\/)/i.test(path)
}
function normalize(path: string) {
  return path.replaceAll("\\", "/").replace(/^([a-z]:)\/{2,}/i, "$1/")
}
function prefix(path: string) {
  const value = normalize(path)
  return value.endsWith("/") ? value : value + "/"
}

function localPath(line: string) {
  const value = line.trim()
  return value && !value.startsWith("#") && !uri(value) ? value : ""
}

export function parsePlaylist(source: string) {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  if (source.includes("\0")) return { error: "failed" } as const
  const lines = source.replace(/^\uFEFF/, "").split(/\r\n?|\n/)
  if (lines.at(-1) === "") lines.pop()
  if (lines.length > 20000) return { error: "large" } as const
  if (lines.some((line) => /^#EXT-X-/i.test(line.trimStart())))
    return { error: "hls" } as const
  if (!lines.some(localPath)) return { error: "format" } as const
  return { lines }
}

export function convert(source: string, options: Options) {
  if (!source.trim()) return null
  const parsed = parsePlaylist(source)
  if (parsed.error) return { error: parsed.error } as const
  const { lines } = parsed
  const from = options.from.trim()
  const to = options.to.trim()
  const start = from ? prefix(from) : ""
  const target = from ? prefix(to || ".") : ""
  if (
    (!from && to) ||
    [from, to].some((p) => p.startsWith("#") || /[\p{Cc}]/u.test(p) || uri(p))
  )
    return { error: "invalid" } as const
  let paths = 0,
    changed = 0,
    matched = false,
    size = 0
  for (const [i, line] of lines.entries()) {
    const value = localPath(line)
    if (!value) continue
    paths++
    const path = normalize(value)
    if (
      !path.startsWith(start) ||
      path === start ||
      (start === "/" && path.startsWith("//"))
    )
      continue
    matched = true
    const mapped = start
      ? target + path.slice(start.length).replace(/^\/+/, "")
      : path
    size += mapped.length
    if (size > 4 * limit) return { error: "large" } as const
    const result = options.slash === "/" ? mapped : mapped.replaceAll("/", "\\")
    if (result !== value) {
      lines[i] = line.replace(value, () => result)
      changed++
    }
  }
  if (!matched) return { error: "noMatch" } as const
  const eol = options.slash === "/" ? "\n" : "\r\n"
  const text = lines.join(eol) + eol
  if (new TextEncoder().encode(text).length > 4 * limit)
    return { error: "large" } as const
  return { paths, changed, text }
}
