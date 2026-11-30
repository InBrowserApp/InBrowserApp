import { decodeHTMLStrict } from "entities/decode"
import GitHubSlugger from "github-slugger"
import { Marked, Parser, type Tokens } from "marked"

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

function addHtmlAnchors(raw: string, anchors: Set<string>) {
  const tags = raw
    .replace(/<!--[\s\S]*?(?:-->|$)/g, "")
    .matchAll(/<([a-z][\w:-]*)\b((?:[^'"<>]|"[^"]*"|'[^']*')*)>/gi)
  for (const [, tag, attributes] of tags) {
    for (const [
      ,
      key,
      doubleQuoted,
      singleQuoted,
      unquoted,
    ] of attributes!.matchAll(
      /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+)))?/g
    )) {
      const name = key!.toLowerCase()
      const value = doubleQuoted ?? singleQuoted ?? unquoted
      if (
        value &&
        (name === "id" || (name === "name" && tag!.toLowerCase() === "a"))
      ) {
        anchors.add(decodeHTMLStrict(value))
      }
    }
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
      addHtmlAnchors(token.raw, anchors)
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
