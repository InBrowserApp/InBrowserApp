export const perSheet = 6
function digits(raw: string) {
  return raw
    .trim()
    .replace(/[０-９٠-٩۰-۹๐-๙]/g, (c) => String(c.charCodeAt(0) % 16))
    .replace(/[०-९]/g, (c) => String(c.charCodeAt(0) - 0x966))
}

export function sequence(start: string, count: string) {
  const first = digits(start)
  const amount = digits(count)
  if (!/^\d{1,8}$/.test(first)) return { error: "startError" } as const
  if (!/^\d{1,3}$/.test(amount) || +amount < 1 || +amount > 300)
    return { error: "countError" } as const
  // Every printed number must also be accepted as the start of a replacement run.
  const maxStart = 100_000_000 - Number(amount)
  if (Number(first) > maxStart) return { error: "range", maxStart } as const
  const numbers = Array.from({ length: +amount }, (_, i) =>
    String(+first + i).padStart(first.length, "0")
  )
  return { numbers } as const
}

export function fit(rawTitle: string, rawDetails: string) {
  // Canvas and preformatted HTML use different tab widths.
  const title = rawTitle.trim().replaceAll("\t", " ")
  const details = rawDetails.trim().replaceAll("\t", " ")
  if (!/[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u.test(title))
    return { error: "required" } as const
  const ctx = document.createElement("canvas").getContext("2d")!
  // Measure at a common size and reserve space for different print font metrics.
  function size(text: string, weight: number, max: number) {
    if (text.length > 200) return 0
    ctx.font = weight + " 100px Arial, sans-serif"
    return Math.min(max, 5400 / ctx.measureText(text).width)
  }
  const titleSize = size(title, 700, 5)
  const detailSize = size(details, 400, 2.9)
  if (titleSize < 2.6) return { error: "title" } as const
  if (detailSize < 2) return { error: "details" } as const
  return { title, details, titleSize, detailSize }
}
