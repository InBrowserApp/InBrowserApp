export const maxBytes = 5 * 1024 * 1024
const maxLines = 50000
type Section = { heading: string; lines: string[] }
type Details = { title: string; author: string; language: string }

const numbered =
  /^(?:chapter|chapitre|kapitel|capítulo|capitolo|hoofdstuk|kapittel|rozdział|глава|bölüm|chương|bab|פרק|الفصل|अध्याय)\s+(?:\p{Nd}+|[ivxlcdm]+)(?=$|[\s.:–—-])/iu
const eastAsian =
  /^(?:第\s*[\p{Nd}〇零一二三四五六七八九十百千万两兩廿]+\s*[章回節节]|제\s*\p{Nd}+\s*장|บทที่\s*\p{Nd}+)/u

// XML 1.0 forbids these characters in both metadata and chapter text.
export const invalidText =
  // oxlint-disable-next-line no-control-regex -- XML 1.0 control characters.
  /[\u0000-\u0008\u000B\u000E-\u001F\uFFFE\uFFFF]|[\uD800-\uDFFF]/u

export function inspect(text: string, detect: boolean) {
  if (
    text.length > maxBytes ||
    (text.length > maxBytes / 3 &&
      new TextEncoder().encode(text).length > maxBytes)
  )
    return "limit"
  if (invalidText.test(text)) return "readError"
  const parts = text.split(/\r\n?|\n|\f/, maxLines + 1)
  if (parts.length > maxLines) return "limit"
  const sections: Section[] = []
  let current: Section | undefined
  for (const part of parts) {
    const line = part.trim()
    const heading =
      detect &&
      line.length <= 120 &&
      (numbered.test(line) || eastAsian.test(line))
    if (heading || (!current && line)) {
      if (sections.length >= 500) return "limit"
      current = { heading: heading ? line : "", lines: [] }
      sections.push(current)
    }
    if (!heading) current?.lines.push(line)
  }
  return sections
}

export function validLanguage(value: string) {
  try {
    if (value.trim())
      Intl.getCanonicalLocales(value.trim().replaceAll("_", "-"))
    return true
  } catch {
    return false
  }
}

function chapterHtml(section: Section, join: boolean) {
  const div = document.createElement("div")
  if (section.heading) {
    const h = document.createElement("h1")
    h.textContent = section.heading
    div.append(h)
  }
  let paragraph: HTMLParagraphElement | undefined
  let previous = ""
  for (const line of section.lines) {
    if (!line) {
      paragraph = undefined
      continue
    }
    if (!paragraph) {
      paragraph = document.createElement("p")
      div.append(paragraph)
    } else if (!join) paragraph.append(document.createElement("br"))
    else if (
      !(
        /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}。，！？、」』]$/u.test(
          previous
        ) &&
        /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(line)
      )
    )
      paragraph.append(" ")
    paragraph.append(line)
    previous = line
  }
  return div.innerHTML
}

export async function createBook(
  sections: Section[],
  details: Details,
  join: boolean,
  contents: string,
  signal: AbortSignal
) {
  const { writeEpub } = await import("@workspace/ebook/write-epub")
  signal.throwIfAborted()
  return writeEpub(
    {
      ...details,
      cover: null,
      missing: false,
      unresolved: false,
      chapters: sections.map((section, i) => ({
        id: "chapter-" + (i + 1),
        title: section.heading || details.title,
        html: chapterHtml(section, join),
        supporting: false,
      })),
    },
    signal,
    { contents, cover: details.title }
  )
}
