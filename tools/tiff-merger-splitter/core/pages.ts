export function selectedPages(value: string, pageCount: number) {
  const text = value
    .normalize("NFKC")
    .replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (digit) =>
      String(digit.charCodeAt(0) & 15)
    )
    .trim()
  if (!text) return Array.from({ length: pageCount }, (_, index) => index)

  const pages = new Set<number>()
  for (const part of text.split(/[,،、]/)) {
    const range = part.trim().match(/^(\d+)(?:\s*[-–—]\s*(\d+))?$/)
    if (!range) return null
    const start = Number(range[1])
    const end = Number(range[2] ?? range[1])
    if (start < 1 || end < start || end > pageCount) return null
    for (let page = start - 1; page < end; page++) pages.add(page)
  }
  return [...pages].sort((a, b) => a - b)
}
