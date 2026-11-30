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

function extractGitHubHeadings(source: string): GitHubHeading[] {
  const slugger = new GitHubSlugger()
  const headings: GitHubHeading[] = []

  markdown.walkTokens(markdown.lexer(markdownBody(source)), (token) => {
    if (token.type !== "heading") return

    const { depth, tokens } = token as Tokens.Heading
    const renderedText = parser
      .parseInline(tokens, textRenderer)
      .replace(/\r?\n/g, " ")
    const anchor = slugger.slug(renderedText)
    const text = renderedText.trim()
    if (anchor && text) headings.push({ level: depth, text, anchor })
  })

  return headings
}

export { extractGitHubHeadings }
export type { GitHubHeading }
