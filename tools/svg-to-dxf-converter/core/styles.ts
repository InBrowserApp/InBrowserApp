const geometryProperties = [
  "d",
  "x",
  "y",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "transform",
  "translate",
  "rotate",
  "scale",
  "transform-origin",
  "transform-box",
]

const shapeProperties = [
  ...geometryProperties,
  "width",
  "height",
  "clip-path",
  "mask",
]

function hasGeometry(
  style: CSSStyleDeclaration,
  properties: readonly string[]
) {
  return properties.some((name) => {
    const value = style.getPropertyValue(name)
    return value && (value !== "none" || name === "d")
  })
}

export function hasInlineGeometry(node: SVGElement, root: SVGSVGElement) {
  return hasGeometry(
    node.style,
    node === root ? geometryProperties : shapeProperties
  )
}

export function styledOutlines(root: SVGSVGElement) {
  const omitted = new Set<Element>()

  function visit(rules: CSSRuleList) {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        const style = rule.style
        if (
          hasGeometry(style, shapeProperties) ||
          style.getPropertyValue("display") === "none" ||
          ["hidden", "collapse"].includes(
            style.getPropertyValue("visibility")
          ) ||
          Number.parseFloat(style.getPropertyValue("opacity")) === 0
        ) {
          if (root.matches(rule.selectorText)) omitted.add(root)
          for (const node of root.querySelectorAll(rule.selectorText))
            omitted.add(node)
        }
      } else if (rule instanceof CSSGroupingRule) visit(rule.cssRules)
    }
  }

  for (const node of root.querySelectorAll("style")) {
    const sheet = new CSSStyleSheet()
    sheet.replaceSync(node.textContent!)
    visit(sheet.cssRules)
  }
  return omitted
}
