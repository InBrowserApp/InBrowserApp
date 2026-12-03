export const categories = ["comments", "revisions", "properties"] as const
type Category = (typeof categories)[number]
export type Findings = Record<Category, boolean>

const wordNamespaces = new Set([
  "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  "http://purl.oclc.org/ooxml/wordprocessingml/main",
])

const word2010 = "http://schemas.microsoft.com/office/word/2010/wordml"
const commentMarks = new Set([
  "commentRangeStart",
  "commentRangeEnd",
  "commentReference",
  "annotationRef",
])
const keepContents = new Set(["ins", "moveTo", "conflictIns"])
const discardContents = new Set(["del", "moveFrom", "conflictDel"])
const revisionMarkup = new Set([
  ...keepContents,
  ...discardContents,
  "moveFromRangeStart",
  "moveFromRangeEnd",
  "moveToRangeStart",
  "moveToRangeEnd",
  "customXmlInsRangeStart",
  "customXmlInsRangeEnd",
  "customXmlDelRangeStart",
  "customXmlDelRangeEnd",
  "customXmlMoveFromRangeStart",
  "customXmlMoveFromRangeEnd",
  "customXmlMoveToRangeStart",
  "customXmlMoveToRangeEnd",
  "customXmlConflictInsertionRangeStart",
  "customXmlConflictInsertionRangeEnd",
  "customXmlConflictDeletionRangeStart",
  "customXmlConflictDeletionRangeEnd",
  "rPrChange",
  "pPrChange",
  "sectPrChange",
  "tblPrChange",
  "tblPrExChange",
  "tblGridChange",
  "trPrChange",
  "tcPrChange",
  "numberingChange",
  "cellIns",
  "cellDel",
  "cellMerge",
  "delText",
  "delInstrText",
  "trackRevisions",
])

export function isWord(element: Element, name = element.localName) {
  return (
    wordNamespaces.has(element.namespaceURI ?? "") && element.localName === name
  )
}

function child(element: Element | undefined, name: string) {
  return Array.from(element?.children ?? []).find((node) => isWord(node, name))
}

function revisionKind(node: Element) {
  return (isWord(node) || node.namespaceURI === word2010) &&
    revisionMarkup.has(node.localName)
    ? node.localName
    : undefined
}

function isSessionId(attribute: Attr) {
  return (
    wordNamespaces.has(attribute.namespaceURI ?? "") &&
    attribute.localName.startsWith("rsid")
  )
}

export function inspectWordXml(xml: Document, findings: Findings) {
  for (const node of xml.getElementsByTagName("*")) {
    if (isWord(node) && commentMarks.has(node.localName))
      findings.comments = true
    if (node.localName !== "trackRevisions" && revisionKind(node))
      findings.revisions = true
    if (isWord(node, "rsids") || Array.from(node.attributes).some(isSessionId))
      findings.properties = true
  }
}

function mergeParagraph(paragraph: Element) {
  let next = paragraph.nextElementSibling
  // Range markers may sit between the two paragraphs.
  while (
    next &&
    ((isWord(next) && commentMarks.has(next.localName)) ||
      revisionKind(next)?.includes("Range") ||
      (isWord(next) && /^(bookmark|perm|proofErr)/.test(next.localName)))
  ) {
    next = next.nextElementSibling
  }
  if (!next || !isWord(next, "p")) return

  // The first paragraph mark is deleted, leaving the next paragraph's style.
  const properties = child(next, "pPr")
  const anchor = properties ? properties.nextSibling : next.firstChild
  const previousProperties = child(paragraph, "pPr")
  for (const node of Array.from(paragraph.childNodes)) {
    if (node !== previousProperties) next.insertBefore(node, anchor)
  }
  for (let node = paragraph.nextSibling; node && node !== next;) {
    const following = node.nextSibling
    next.insertBefore(node, anchor)
    node = following
  }
  paragraph.remove()
}

function acceptRevision(node: Element, kind: string) {
  const parent = node.parentElement
  if (!parent) return

  if (
    (kind === "del" && isWord(parent, "trPr")) ||
    (kind === "cellDel" && isWord(parent, "tcPr"))
  ) {
    parent.parentElement?.remove()
    return
  }

  if (kind === "cellMerge" && isWord(parent, "tcPr")) {
    const ns = parent.namespaceURI
    const merge = node.getAttributeNS(ns, "vMerge")
    if (merge === "rest" || merge === "cont") {
      let value = child(parent, "vMerge")
      if (!value) {
        value = node.ownerDocument.createElementNS(
          ns,
          parent.prefix ? `${parent.prefix}:vMerge` : "vMerge"
        )
        const following = Array.from(parent.children).find(
          (option) =>
            !["cnfStyle", "tcW", "gridSpan", "hMerge"].includes(
              option.localName
            )
        )
        parent.insertBefore(value, following ?? null)
      }
      // Default namespaces never apply to attributes.
      value.setAttributeNS(
        ns,
        `${parent.prefix || "w"}:val`,
        merge === "rest" ? "restart" : "continue"
      )
    }
  }

  if (keepContents.has(kind)) {
    parent.replaceChild(toFragment(node), node)
  } else {
    node.remove()
  }
}

function toFragment(node: Element) {
  const fragment = node.ownerDocument.createDocumentFragment()
  while (node.firstChild) fragment.appendChild(node.firstChild)
  return fragment
}

export function cleanWordXml(xml: Document, choices: Findings) {
  const nodes = Array.from(xml.getElementsByTagName("*")).reverse()
  let changed = false

  if (choices.revisions) {
    for (const node of nodes) {
      if (isWord(node, "p") && child(child(child(node, "pPr"), "rPr"), "del")) {
        mergeParagraph(node)
        changed = true
      }
    }
  }

  for (const node of nodes) {
    if (!node.isConnected) continue
    const kind = choices.revisions && revisionKind(node)
    if (kind) {
      acceptRevision(node, kind)
      changed = true
    } else if (
      (choices.comments && isWord(node) && commentMarks.has(node.localName)) ||
      (choices.properties && isWord(node, "rsids"))
    ) {
      node.remove()
      changed = true
    } else if (choices.properties) {
      for (const attribute of Array.from(node.attributes)) {
        if (!isSessionId(attribute)) continue
        node.removeAttributeNode(attribute)
        changed = true
      }
    }
  }

  return changed
}
