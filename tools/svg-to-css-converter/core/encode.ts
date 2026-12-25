import { SaxesParser } from "saxes"

const namespace = "http://www.w3.org/2000/svg"

export function svgDataUrl(text: string) {
  const source = text.trim()
  const parser = new SaxesParser({ xmlns: true })
  let start = -1
  let end = 0
  let addNamespace = false
  parser.on("doctype", () => {
    throw new Error("DOCTYPE")
  })
  parser.on("opentag", (tag) => {
    if (start !== -1) return
    addNamespace = !tag.uri && !tag.attributes.xmlns
    if (tag.local !== "svg" || (!addNamespace && tag.uri !== namespace))
      throw new Error("Invalid SVG root")
    // A literal < is forbidden inside XML attributes. Keep the original markup without the prolog.
    start = source.lastIndexOf("<", parser.position - 1)
  })
  parser.on("closetag", () => {
    end = parser.position
  })
  try {
    parser.write(source).close()
    const root = source.slice(start, end)
    const svg = addNamespace
      ? root.replace(/^<svg/, `<svg xmlns="${namespace}"`)
      : root
    return (
      "data:image/svg+xml," + encodeURIComponent(svg).replaceAll("'", "%27")
    )
  } catch {
    return ""
  }
}
