// A pasted prefix repeated across thousands of rows can exceed browser string limits.
const maxLength = 2_000_000

export function wrapLines(
  text: string,
  prefix: string,
  suffix: string,
  skipBlank: boolean
) {
  if (text.length > maxLength) return null
  if (!text || (!prefix && !suffix) || (skipBlank && !text.trim())) return text

  // Keep separators in odd slots. The empty tail after a final newline is not a row.
  const parts = text.split(/(\r\n|[\r\n\u2028\u2029])/)
  let size = text.length
  for (let i = 0; i < parts.length; i += 2) {
    const line = parts[i]!
    if (i === parts.length - 1 && !line) break
    if (skipBlank && !line.trim()) continue
    size += prefix.length + suffix.length
    if (size > maxLength) return null
    parts[i] = prefix + line + suffix
  }
  return parts.join("")
}
