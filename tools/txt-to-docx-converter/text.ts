export const maxBytes = 2 * 1024 * 1024
// Bound both decoded text and the number of paragraph/run objects built by docx.
export function inspect(text: string) {
  if (
    text.length > maxBytes ||
    (text.length > maxBytes / 3 &&
      new TextEncoder().encode(text).length > maxBytes)
  )
    return "limit"
  if (
    // oxlint-disable-next-line no-control-regex -- XML 1.0 excludes these characters.
    /[\u0000-\u0008\u000B-\u000C\u000E-\u001F\uFFFE\uFFFF]|[\uD800-\uDFFF]/u.test(
      text
    )
  )
    return "readError"
  if (
    text.split(/\r\n?|\n/, 20001).length > 20000 ||
    text.split("\t", 50002).length > 50001
  )
    return "limit"
  return null
}
