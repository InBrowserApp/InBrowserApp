export type Rule =
  | { mode: "replace"; find: string; replacement: string }
  | { mode: "affix"; prefix: string; suffix: string }
  | { mode: "number"; prefix: string; start: number }

const invalidCharacters = /[<>:"/\\|?*\p{Cc}]|[. ]$/u
const reservedStem = /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])$/i
const encoder = new TextEncoder()

function isValidName(name: string) {
  return (
    name.length > 0 &&
    !invalidCharacters.test(name) &&
    !reservedStem.test(name.split(".")[0]!.trimEnd()) &&
    encoder.encode(name).length <= 255
  )
}

function filenameKey(name: string) {
  return name.normalize("NFC").replace(/\p{Lowercase}/gu, (character) => {
    const uppercase = character.toUpperCase()
    // Filesystem case tables map single characters without expansions like ß to SS.
    return /^.$/u.test(uppercase) ? uppercase : character
  })
}

function splitName(name: string, keepExtensions: boolean): [string, string] {
  const dot = name.lastIndexOf(".")
  return keepExtensions && dot > 0
    ? [name.slice(0, dot), name.slice(dot)]
    : [name, ""]
}

export function parseStartNumber(value: string, count: number): number | null {
  const number = Number(value)
  return value.trim() &&
    Number.isSafeInteger(number) &&
    number >= 0 &&
    number <= Number.MAX_SAFE_INTEGER - Math.max(0, count - 1)
    ? number
    : null
}

export function previewRenames(
  files: readonly File[],
  rule: Rule,
  keepExtensions: boolean,
  language: string
) {
  let order = files
  let digits = 0
  if (rule.mode === "number") {
    const { compare } = new Intl.Collator(language, { numeric: true })
    order = [...files].sort((a, b) => compare(a.name, b.name))
    digits = Math.max(2, String(rule.start + files.length - 1).length)
  }

  const counts = new Map<string, number>()
  const rows = order.map((file, index) => {
    const [stem, suffix] = splitName(file.name, keepExtensions)
    let next = stem
    switch (rule.mode) {
      case "replace":
        if (rule.find) next = stem.replaceAll(rule.find, () => rule.replacement)
        break
      case "affix":
        next = rule.prefix + stem + rule.suffix
        break
      case "number":
        next = rule.prefix + String(rule.start + index).padStart(digits, "0")
        break
    }
    const name = next + suffix
    const key = filenameKey(name)
    counts.set(key, (counts.get(key) ?? 0) + 1)
    return { file, name, key }
  })

  return rows.map(
    ({ file, name, key }) =>
      ({
        file,
        name,
        error: !isValidName(name)
          ? "invalidName"
          : counts.get(key)! > 1
            ? "duplicateName"
            : null,
      }) as const
  )
}
