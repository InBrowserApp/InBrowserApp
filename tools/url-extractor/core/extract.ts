// Stop at prose punctuation that URL parsers would otherwise accept as path text.
const boundary =
  /(?!\p{Join_Control})[\s\p{Cc}\p{Cf}<>|"\x60\\“”‘«»‹›。、「」『』【】《》，：；？！،؛؟।॥]/u
const pairs = new Map([
  ["(", ")"],
  ["（", "）"],
  ["[", "]"],
  ["{", "}"],
])
const closers = new Set(pairs.values())

function addressEnd(text: string, from: number, quoted: boolean) {
  const closing: string[] = []
  let part: "authority" | "path" | "suffix" = "authority"
  let end = from
  for (; end < text.length; end++) {
    const char = text[end]!
    if (boundary.test(char)) break
    if (char === "/" && part === "authority") part = "path"
    if (char === "?" || char === "#") part = "suffix"
    if (char === "（" && part === "authority") break
    if (char === "'" || char === "’") {
      if (
        part === "authority" ||
        (quoted && !/[\p{L}\p{N}]/u.test(text.charAt(end + 1)))
      )
        break
    }
    // An adjacent email could otherwise change the host. Inside a query,
    // even a comma-separated list of addresses can be a single value.
    if (char === "," || char === ";") {
      if (part === "authority") break
      if (
        part === "path" &&
        /^(?:https?:\/\/|www\.|[^,;@\s/?#]+@)/i.test(text.slice(end + 1))
      )
        break
    }
    const close = pairs.get(char)
    if (close) closing.push(close)
    else if (closers.has(char) && closing.pop() !== char) break
  }
  return end
}

export function extractUrls(text: string) {
  const start = /(?<![\w@])https?:\/\/|(?<![\w@./-])www\./gi
  const urls: string[] = []
  for (let match = start.exec(text); match; match = start.exec(text)) {
    const from = start.lastIndex
    const quoted = /['‘]/.test(text.charAt(match.index - 1))
    let end = addressEnd(text, from, quoted)
    start.lastIndex = end
    while (end > from && ".,;:!?…*".includes(text[end - 1]!)) end--
    const raw = text.slice(match.index, end)
    const www = /^www\./i.test(raw)
    if (www && !/^www\.[^./?#@:]+\.[^/?#@:]+(?=[:/?#]|$)/i.test(raw)) continue
    if (end === from || "/?#".includes(text[from]!)) continue
    // Validate without serializing. Even the spelling of percent escapes can matter.
    if (URL.canParse(www ? "https://" + raw : raw)) urls.push(raw)
  }
  return urls
}
