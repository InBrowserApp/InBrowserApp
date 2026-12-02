import { Document, Packer } from "docx"
import { htmlToContent, htmlToRuns } from "docx/html"
import { Marked, Renderer } from "marked"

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

export async function convertMarkdown(source: string) {
  let imagesOmitted = false
  const renderer = new Renderer()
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
    return literalHtml(
      this.parser.parseInline(token.tokens, this.parser.textRenderer)
    )
  }

  const html = new Marked({ gfm: true, renderer }).parse(source, {
    async: false,
  })
  const children = htmlToContent(html, { stylesheet })
  if (!children.length) return null

  const file = await Packer.toBlob(new Document({ sections: [{ children }] }))
  return { file, imagesOmitted }
}
