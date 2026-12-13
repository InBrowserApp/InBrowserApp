const invalidNameCharacters = /[<>:"/\\|?*\p{Cc}]/gu
const reservedName = /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\s*\.|$)/i

export function safeName(name: string) {
  const escaped = name.replace(invalidNameCharacters, "_")
  if (!escaped.replace(/[. ]/g, "")) return "Sheet"
  return reservedName.test(escaped.trim()) ? `_${escaped}` : escaped
}

export function uniqueSheetNames(sheets: string[]) {
  const names = sheets.map(safeName)
  const canonical = (name: string) => name.normalize("NFC").toLowerCase()
  const reserved = new Set(names.map(canonical))
  const used = new Set<string>()
  return names.map((base) => {
    let name = base
    if (used.has(canonical(name))) {
      let suffix = 2
      do {
        name = `${base} (${suffix++})`
      } while (used.has(canonical(name)) || reserved.has(canonical(name)))
    }
    used.add(canonical(name))
    return name
  })
}
