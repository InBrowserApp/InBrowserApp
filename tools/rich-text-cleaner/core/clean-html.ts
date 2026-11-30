import createDOMPurify from "dompurify"

const tags = [
  "a",
  "b",
  "blockquote",
  "br",
  "caption",
  "code",
  "del",
  "div",
  "em",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "i",
  "li",
  "ol",
  "p",
  "pre",
  "s",
  "span",
  "strong",
  "sub",
  "sup",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "tr",
  "u",
  "ul",
]

function keepEmphasis(element: HTMLElement) {
  const { fontStyle, fontWeight, textDecoration, textDecorationLine } =
    element.style
  const decoration = textDecorationLine || textDecoration
  const marks = [
    [
      "strong",
      fontWeight === "bold" ||
        fontWeight === "bolder" ||
        Number(fontWeight) >= 600,
    ],
    ["em", fontStyle === "italic" || fontStyle.startsWith("oblique")],
    ["u", decoration.includes("underline")],
    ["s", decoration.includes("line-through")],
  ] as const

  element.removeAttribute("style")
  let target = element
  if (
    /^(b|strong)$/.test(element.localName) &&
    /^(normal|[1-5]\d\d)$/.test(fontWeight)
  ) {
    target = element.ownerDocument.createElement("span")
    for (const { name, value } of element.attributes) {
      target.setAttribute(name, value)
    }
    target.append(...element.childNodes)
    element.replaceWith(target)
  }

  if (
    target.querySelector(
      "blockquote,caption,div,h1,h2,h3,h4,h5,h6,hr,li,ol,p,pre,table,tbody,td,tfoot,th,thead,tr,ul"
    )
  ) {
    return
  }

  for (const [tag, keep] of marks) {
    if (!keep || target.localName === tag) continue
    const mark = target.ownerDocument.createElement(tag)
    mark.append(...target.childNodes)
    target.append(mark)
  }
}

export function cleanHtml(source: string) {
  const fragment = createDOMPurify(window).sanitize(source, {
    RETURN_DOM_FRAGMENT: true,
    ALLOWED_TAGS: tags,
    ALLOWED_ATTR: [
      "colspan",
      "dir",
      "href",
      "lang",
      "rowspan",
      "start",
      "style",
      "title",
    ],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
  })
  const body = fragment.ownerDocument.createElement("div")
  body.append(fragment)

  for (const element of body.querySelectorAll<HTMLElement>("[style]")) {
    keepEmphasis(element)
  }
  for (const span of body.querySelectorAll(
    "span:not([dir]):not([lang]):not([title])"
  )) {
    span.replaceWith(...span.childNodes)
  }

  return body.innerHTML
}

export function textAsHtml(text: string) {
  const element = document.createElement("div")
  element.textContent = text.replace(/\r\n?/g, "\n")
  return element.innerHTML.replace(/\n/g, "<br>")
}
