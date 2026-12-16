export const blank = {
  title: "",
  description: "",
  page: "",
  image: "",
  alt: "",
}
type Draft = typeof blank

function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

function webUrl(input: string) {
  const value = input.trim()
  if (!value) return ""
  if (!/^https?:\/\/[^/]/i.test(value) || /[\s\\]/.test(value)) return null
  try {
    const url = new URL(value)
    return url.username || url.password ? null : url.href
  } catch {
    return null
  }
}

export function generate(data: Draft) {
  const title = data.title.trim()
  const description = data.description.trim().replace(/\s+/g, " ")
  const alt = data.alt.trim()
  const page = webUrl(data.page)
  const image = webUrl(data.image)
  const errors: Partial<
    Record<keyof Draft, "invalid" | "titleRequired" | "pageRequired">
  > = {}
  if (!title && (description || data.page.trim() || data.image.trim()))
    errors.title = "titleRequired"
  if (page === null) errors.page = "invalid"
  else if (image && !page) errors.page = "pageRequired"
  if (image === null) errors.image = "invalid"
  const preview = { title, description, page }
  if (!title || page === null || image === null || (image && !page))
    return { errors, preview, html: "" }
  const lines = ["<title>" + escapeHtml(title) + "</title>"]
  function meta(key: string, value: string) {
    if (!value) return
    const attribute = key.startsWith("og:") ? "property" : "name"
    lines.push(`<meta ${attribute}="${key}" content="${escapeHtml(value)}">`)
  }
  meta("description", description)
  if (page) lines.push(`<link rel="canonical" href="${escapeHtml(page)}">`)
  if (image) {
    lines.push("")
    meta("og:type", "website")
    meta("og:title", title)
    meta("og:url", page)
    meta("og:image", image)
    meta("og:image:alt", alt)
    meta("og:description", description)
    lines.push("")
    meta("twitter:card", "summary_large_image")
    meta("twitter:title", title)
    meta("twitter:image", image)
    meta("twitter:image:alt", alt)
    meta("twitter:description", description)
  }
  return { errors, preview, html: lines.join("\n") }
}
