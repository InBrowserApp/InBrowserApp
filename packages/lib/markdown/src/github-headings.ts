import { decodeHTMLStrict } from "entities/decode"
import GitHubSlugger from "github-slugger"
import { Marked, Parser, type Tokens } from "marked"
import { parseFragment, type DefaultTreeAdapterTypes } from "parse5"

type GitHubHeading = Readonly<{
  level: number
  text: string
  anchor: string
}>

const markdown = new Marked({ gfm: true })
const parser = new Parser()
const textRenderer = parser.textRenderer

textRenderer.html = ({ text }) => (/^<br\s*\/?>$/i.test(text) ? " " : "")
textRenderer.image = () => ""
textRenderer.br = () => " "
textRenderer.text = (token) =>
  token.type === "escape" || ("escaped" in token && token.escaped)
    ? token.text
    : decodeHTMLStrict(token.text)

function htmlText(element: DefaultTreeAdapterTypes.Element): string {
  return element.childNodes
    .map((child) =>
      "value" in child ? child.value : "tagName" in child ? htmlText(child) : ""
    )
    .join("")
}

function visitHtml(
  root: DefaultTreeAdapterTypes.ParentNode,
  visit: (element: DefaultTreeAdapterTypes.Element) => void
) {
  for (const child of root.childNodes) {
    if (
      !("tagName" in child) ||
      /^(script|style|template)$/.test(child.tagName)
    ) {
      continue
    }

    visit(child)
    visitHtml(child, visit)
  }
}

function markdownBody(source: string) {
  const document = source.replace(/^\uFEFF/, "")
  const block = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(
    document
  )
  if (!block) return document

  const firstContentLine = block[1]!
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith("#"))
  const yamlProperty = /^(?:[\w.-]+|"[^"]+"|'[^']+'):(?:[ \t]|$)/
  return firstContentLine && yamlProperty.test(firstContentLine)
    ? document.slice(block[0].length)
    : document
}

function readGitHubMarkdown(source: string) {
  const slugger = new GitHubSlugger()
  const headings: GitHubHeading[] = []
  const links: string[] = []
  const anchors = new Set<string>()

  markdown.walkTokens(markdown.lexer(markdownBody(source)), (token) => {
    if (token.type === "link" || token.type === "image") {
      links.push(decodeHTMLStrict((token as Tokens.Link | Tokens.Image).href))
    } else if (token.type === "html") {
      visitHtml(parseFragment(token.raw), (element) => {
        for (const { name, value } of element.attrs) {
          if (name === "id" || (element.tagName === "a" && name === "name")) {
            if (value) anchors.add(value)
          } else if (
            (element.tagName === "a" && name === "href") ||
            (element.tagName === "img" && name === "src")
          ) {
            links.push(value.trim())
          }
        }

        if (/^h[1-6]$/.test(element.tagName)) {
          const anchor = slugger.slug(htmlText(element))
          if (anchor) anchors.add(anchor)
        }
      })
    } else if (token.type === "heading") {
      const { depth, tokens } = token as Tokens.Heading
      const renderedText = parser
        .parseInline(tokens, textRenderer)
        .replace(/\r?\n/g, " ")
      const anchor = slugger.slug(renderedText)
      if (anchor) anchors.add(anchor)

      const text = renderedText.trim()
      if (anchor && text) headings.push({ level: depth, text, anchor })
    }
  })

  return { anchors, headings, links }
}

function extractGitHubHeadings(source: string) {
  return readGitHubMarkdown(source).headings
}

export { extractGitHubHeadings, readGitHubMarkdown }
export type { GitHubHeading }
