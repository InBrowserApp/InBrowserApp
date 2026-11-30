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

function extractGitHubHeadings(source: string): GitHubHeading[] {
  const slugger = new GitHubSlugger()
  const headings: GitHubHeading[] = []

  markdown.walkTokens(
    markdown.lexer(source.replace(/^\uFEFF/, "")),
    (token) => {
      if (token.type !== "heading") return

      const { depth, tokens } = token as Tokens.Heading
      const text = parser
        .parseInline(tokens, textRenderer)
        .replace(/\r?\n/g, " ")
        .trim()
      const anchor = slugger.slug(text)
      if (anchor) headings.push({ level: depth, text, anchor })
    }
  )

  return headings
}

export { extractGitHubHeadings }
export type { GitHubHeading }
