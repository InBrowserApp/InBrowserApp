import { Document, Packer } from "docx"
import { htmlToContent, htmlToRuns } from "docx/html"
import { decodeHTMLStrict } from "entities/decode"
import GithubSlugger from "github-slugger"
import { Marked, Parser, Renderer, type Token } from "marked"

const rasterData =
  /^data:image\/(?:png;base64,iVBOR|jpeg;base64,\/9j\/|gif;base64,R0lGOD|bmp;base64,Qk)/i
const stylesheet = `
  table { border-collapse: collapse; }
  th, td { border: 1px solid #b1b8c4; padding: 5px; }
  th { background-color: #f0f2f6; }
  pre, code { font-family: Consolas, monospace; }
`

function literalHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

function directionAttribute(text: string) {
  const firstLetter = text.match(/\p{L}/u)?.[0]
  if (!firstLetter) return ""
  return /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(firstLetter)
    ? ' dir="rtl"'
    : ' dir="ltr"'
}

export async function convertMarkdown(source: string) {
  let imagesOmitted = false
  const renderer = new Renderer()
  const textParser = new Parser()
  const plainText = textParser.textRenderer
  const headingIds = new GithubSlugger()
  plainText.text = (token) =>
    token.type === "escape" || ("escaped" in token && token.escaped)
      ? token.text
      : decodeHTMLStrict(token.text)
  const textOf = (tokens: Token[]) => textParser.parseInline(tokens, plainText)

  renderer.heading = function ({ depth, tokens }) {
    const text = textOf(tokens)
    const id = headingIds.slug(text)
    return `<h${depth} id="${id}"${directionAttribute(text)}>${this.parser.parseInline(tokens)}</h${depth}>\n`
  }
  renderer.paragraph = function ({ tokens }) {
    const text = textOf(tokens)
    return `<p${directionAttribute(text)}>${this.parser.parseInline(tokens)}</p>\n`
  }

  const renderListItem = renderer.listitem
  renderer.listitem = function (token) {
    return renderListItem
      .call(this, token)
      .replace(/^<li\b/, `<li${directionAttribute(token.text)}`)
  }

  const renderTableCell = renderer.tablecell
  renderer.tablecell = function (token) {
    const text = textOf(token.tokens)
    return renderTableCell
      .call(this, token)
      .replace(/^<t[dh]\b/, `$&${directionAttribute(text)}`)
  }

  const renderImage = renderer.image
  renderer.html = ({ text, block }) => {
    const literal = literalHtml(text)
    return block ? `<pre><code>${literal}</code></pre>` : literal
  }
  renderer.image = function (token) {
    if (rasterData.test(token.href)) {
      const html = renderImage.call(this, token)
      const runs = htmlToRuns(html)
      if (runs.length > 0) return html
    }

    imagesOmitted = true
    return literalHtml(textOf(token.tokens))
  }

  const html = new Marked({ gfm: true, renderer }).parse(source, {
    async: false,
  })
  const children = htmlToContent(html, { stylesheet })
  if (!children.length) return null

  const file = await Packer.toBlob(new Document({ sections: [{ children }] }))
  return { file, imagesOmitted }
}
