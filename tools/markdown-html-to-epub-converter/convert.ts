import type { BookSnapshot } from "@workspace/ebook"
import { bookImages } from "@workspace/ebook/images"
import { writeEpub } from "@workspace/ebook/write-epub"
import { buildMarkdownPreview } from "@workspace/markdown"
import { prepareWebDocument } from "@workspace/web-document"
import type { Manuscript, Messages } from "./types"

const headingSelector = "h1,h2,h3,h4,h5,h6"

function readable(node: Node) {
  return Boolean(
    node.textContent?.trim() ||
    (node instanceof Element &&
      (node.matches("img,table") || node.querySelector("img,table")))
  )
}

function chapterRoot(body: HTMLElement) {
  const [child, second] = Array.from(body.childNodes).filter(readable)
  return !second &&
    child instanceof HTMLElement &&
    child.matches("main,article,section,div")
    ? child
    : body
}

function chapters(body: HTMLElement, title: string) {
  const root = chapterRoot(body)
  const chapterTag = Array.from(root.children)
    .map((element) => element.localName)
    .filter((name) => /^h[1-6]$/.test(name))
    .sort()[0]
  const parts: BookSnapshot["chapters"] = []
  let sectionTitle = title
  let nodes: Node[] = []
  let started = false

  function appendChapter() {
    if (!nodes.some(readable)) return
    const wrapper = root.cloneNode(false) as HTMLElement
    if (parts.length) wrapper.removeAttribute("id")
    wrapper.append(...nodes)
    parts.push({
      id: `chapter-${parts.length + 1}`,
      title: sectionTitle,
      html: root === body ? wrapper.innerHTML : wrapper.outerHTML,
      supporting: false,
    })
  }

  for (const node of Array.from(root.childNodes)) {
    if (node instanceof Element && node.localName === chapterTag) {
      if (started) {
        appendChapter()
        nodes = []
      }
      started = true
      sectionTitle = node.textContent?.trim() || title
    }
    nodes.push(node)
  }
  appendChapter()
  return parts
}

function resolveAnchors(body: HTMLElement) {
  const anchors = new Map<string, string>()
  Array.from(body.querySelectorAll<HTMLElement>("[id]")).forEach(
    (node, index) => {
      const id = `source-anchor-${index + 1}`
      if (!anchors.has(node.id)) anchors.set(node.id, id)
      node.id = id
    }
  )

  let unresolved = false
  for (const link of body.querySelectorAll('a[href^="#"]')) {
    const fragment = link.getAttribute("href")!.slice(1)
    let target: string
    try {
      target = decodeURIComponent(fragment)
    } catch {
      target = fragment
    }
    const id = anchors.get(target)
    if (id) {
      link.setAttribute("href", `#${id}`)
    } else {
      link.removeAttribute("href")
      unresolved = true
    }
  }
  return unresolved
}

async function embedImages(body: HTMLElement, signal: AbortSignal) {
  const images = bookImages(signal)
  for (const image of body.querySelectorAll("img")) {
    const source = image.getAttribute("src")
    const embedded = source && (await images.embed(source))
    if (embedded) image.setAttribute("src", embedded)
    else image.replaceWith(image.getAttribute("alt") || "")
  }
  return images.missing
}

export async function convertManuscript(
  manuscript: Manuscript,
  signal: AbortSignal,
  messages: Pick<Messages, "untitled" | "contents">
) {
  signal.throwIfAborted()
  const html =
    manuscript.format === "markdown"
      ? buildMarkdownPreview(manuscript.source, messages.untitled).html
      : manuscript.source
  const safe = prepareWebDocument(html, {
    emptyText: "",
    headingText: messages.untitled,
    links: "direct",
    print: true,
  })
  if (safe.empty) throw new Error("empty")

  const doc = new DOMParser().parseFromString(safe.html, "text/html")
  doc.body.querySelectorAll("style,title").forEach((node) => node.remove())
  const title =
    manuscript.title.trim() ||
    safe.title ||
    doc.body.querySelector(headingSelector)?.textContent?.trim() ||
    messages.untitled
  const language = manuscript.language.trim() || doc.documentElement.lang
  const unresolved = resolveAnchors(doc.body)
  const unavailableImages = Boolean(doc.body.querySelector("img:not([src])"))
  const missing = (await embedImages(doc.body, signal)) || unavailableImages
  const parts = chapters(doc.body, title)
  if (!parts.length) throw new Error("empty")

  const book: BookSnapshot = {
    title,
    author: manuscript.author.trim(),
    language,
    chapters: parts,
    cover: null,
    unresolved,
    missing,
  }
  const file = await writeEpub(book, signal, {
    contents: messages.contents,
    cover: title,
  })
  const name =
    title
      .replace(/[<>:"/\\|?*]+/g, "-")
      .slice(0, 120)
      .replace(/[. ]+$/, "") || messages.untitled
  return {
    file,
    filename: `${name}.epub`,
    title,
    chapterCount: parts.length,
    unresolved,
    missing,
  }
}
