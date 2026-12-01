import { liteAdaptor } from "mathjax-full/js/adaptors/liteAdaptor.js"
import type { LiteElement } from "mathjax-full/js/adaptors/lite/Element.js"
import { RegisterHTMLHandler } from "mathjax-full/js/handlers/html.js"
import { TeX } from "mathjax-full/js/input/tex.js"
import "mathjax-full/js/input/tex/ams/AmsConfiguration.js"
import "mathjax-full/js/input/tex/mhchem/MhchemConfiguration.js"
import { mathjax } from "mathjax-full/js/mathjax.js"
import { SVG } from "mathjax-full/js/output/svg.js"
import { SafeHandler } from "mathjax-full/js/ui/safe/SafeHandler.js"

const adaptor = liteAdaptor()
SafeHandler(RegisterHTMLHandler(adaptor))

const tex = new TeX({ packages: ["base", "ams", "mhchem"] })
const math = mathjax.document("", {
  InputJax: tex,
  // Keep text labels in one run so the browser can shape scripts like Arabic.
  OutputJax: new SVG({ fontCache: "local", mtextFont: "serif" }),
  // SVG downloads contain notation without user-supplied links or styles.
  safeOptions: {
    allow: { URLs: "none", classes: "none", cssIDs: "none", styles: "none" },
  },
})

type RenderResult =
  | { status: "empty" | "invalid" }
  | { status: "ready"; latex: string; svg: string }

function notationIsGrouped(notation: string) {
  let depth = 0
  for (const [token] of notation.matchAll(/\\.|[{}]/gs)) {
    if (token === "{") depth += 1
    if (token === "}") depth -= 1
    if (depth < 0) return false
  }
  return depth === 0
}

export function renderChemistry(source: string): RenderResult {
  const text = source.trim()
  const wrapped = text.match(/^\\ce\s*\{([\s\S]*)\}$/)
  const notation = (wrapped?.[1] ?? text).trim()
  if (!notation) return { status: "empty" }
  // Keep the entire input inside one mhchem expression.
  if (!notationIsGrouped(notation)) return { status: "invalid" }

  const latex = `\\ce{${notation}}`

  try {
    const container = math.convert(latex, { display: true }) as LiteElement
    if (tex.parseOptions.error) return { status: "invalid" }

    const svg = adaptor.firstChild(container) as LiteElement
    // Pixel dimensions keep the exported image portable. SVG font units are 1/1000 em.
    const viewBox = adaptor.getAttribute(svg, "viewBox") as string | undefined
    const [, , width, height] = viewBox?.split(" ").map(Number) ?? []
    if (width && height) {
      adaptor.setAttribute(svg, "width", Math.ceil(width * 0.024))
      adaptor.setAttribute(svg, "height", Math.ceil(height * 0.024))
    }
    adaptor.removeAttribute(svg, "style")
    return { status: "ready", latex, svg: adaptor.outerHTML(svg) }
  } catch {
    return { status: "invalid" }
  }
}
