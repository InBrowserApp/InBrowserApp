// Stop at prose punctuation that URL parsers would otherwise accept as path text.
const boundary =
  /[\s\p{Cc}\p{Cf}<>|"\x60\\“”‘’«»‹›。、「」『』【】《》（），：；？！،؛؟।॥]/u
const pairs = new Map([
  ["(", ")"],
  ["[", "]"],
  ["{", "}"],
])

function addressEnd(text: string, from: number) {
  const closing: string[] = []
  let end = from
  for (; end < text.length; end++) {
    const char = text[end]!
    if (boundary.test(char)) break
    // Keep an apostrophe inside a word, as in a name on a wiki page.
    if (char === "'" && !/\p{L}/u.test(text[end + 1] ?? "")) break
    // A comma or semicolon inside a query can belong to the URL.
    if (
      (char === "," || char === ";") &&
      /^(?:https?:\/\/|www\.)/i.test(text.slice(end + 1, end + 9))
    )
      break
    const close = pairs.get(char)
    if (close) closing.push(close)
    else if (")]}".includes(char) && closing.pop() !== char) break
  }
  return end
}

export function extractUrls(text: string) {
  const start = /(?<![\w@])https?:\/\/|(?<![\w@./-])www\./gi
  const urls: string[] = []
  for (let match = start.exec(text); match; match = start.exec(text)) {
    const from = start.lastIndex
    let end = addressEnd(text, from)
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
