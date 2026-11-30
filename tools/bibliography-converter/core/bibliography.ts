import { plugins } from "@citation-js/core"
import "@citation-js/plugin-csl"
import createDOMPurify from "dompurify"

import type { BibliographyStyle, InputFormat } from "../formats"
import { readReferences, type Conversion } from "./convert"
import mla from "../styles/modern-language-association.csl?raw"
import chicago from "../styles/chicago-author-date.csl?raw"

const styles = plugins.config.get("@csl").styles
styles.add("mla", mla)
styles.add("chicago", chicago)

const formattingStyles = new Set([
  "font-style:normal;",
  "font-variant:small-caps;",
  "font-variant:normal;",
  "font-weight:normal;",
  "text-decoration:none;",
  "text-decoration:underline;",
])

export function renderBibliography(html: string, style: BibliographyStyle) {
  const purifier = createDOMPurify(window)
  purifier.addHook("uponSanitizeAttribute", (node, attribute) => {
    if (attribute.attrName === "style") {
      attribute.keepAttr =
        node.localName === "span" && formattingStyles.has(attribute.attrValue)
    }
    if (attribute.attrName === "class") {
      attribute.keepAttr =
        node.localName === "div" &&
        ["csl-bib-body", "csl-entry"].includes(attribute.attrValue)
    }
  })
  const inert = document.createElement("template").content.ownerDocument
  const result = inert.createElement("div")
  result.innerHTML = html
  purifier.sanitize(result, {
    IN_PLACE: true,
    ALLOWED_TAGS: ["div", "span", "b", "i", "em", "sup", "sub", "br"],
    ALLOWED_ATTR: ["style", "class"],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
  })
  const entries = Array.from(
    result.querySelectorAll(".csl-bib-body > .csl-entry")
  )
  const spacing =
    style === "chicago"
      ? "line-height:1.25;margin-bottom:1.25em;"
      : "line-height:2;"
  for (const entry of entries) {
    entry.setAttribute("dir", "auto")
    entry.setAttribute(
      "style",
      "margin-inline-start:0.5in;text-indent:-0.5in;" + spacing
    )
  }

  return {
    output: entries.map((entry) => entry.textContent).join("\n"),
    bibliography: { html: result.innerHTML, count: entries.length },
  }
}

export function styleReferences(
  input: string,
  source: InputFormat,
  style: BibliographyStyle
): Conversion {
  const parsed = readReferences(input, source)
  if (!parsed) return { state: "inputError" }
  const { entries, duplicates } = parsed

  try {
    // The processor indexes records by ID. Keep duplicate input IDs distinct.
    const indexed = entries.map((entry, index) => ({
      ...entry,
      id: String(index),
    }))
    const html = plugins.output.format("bibliography", indexed, {
      style,
      lang: "en-US",
      format: "html",
      asEntryArray: false,
    }) as string
    return {
      state: "converted",
      ...renderBibliography(html, style),
      count: entries.length,
      duplicates,
    }
  } catch {
    return { state: "outputError" }
  }
}
