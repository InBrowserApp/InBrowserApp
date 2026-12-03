import type { Translation } from "./catalog"

const atomicCodes = new Set([
  "x",
  "ph",
  "bpt",
  "ept",
  "bx",
  "ex",
  "it",
  "sc",
  "ec",
  "sm",
  "em",
  "cp",
])

function children(parent: Element, name: string) {
  return Array.from(parent.children).filter(
    (item) =>
      item.localName === name && item.namespaceURI === parent.namespaceURI
  )
}

function textAndCodes(container: Element | undefined) {
  const codes: string[] = []
  const parts: string[] = []
  const text: string[] = []
  if (!container) return { display: "", text: "", codes }

  function visit(parent: Element) {
    for (const node of Array.from(parent.childNodes)) {
      if (
        node.nodeType === Node.TEXT_NODE ||
        node.nodeType === Node.CDATA_SECTION_NODE
      ) {
        const value = (node as CharacterData).data
        parts.push(value)
        text.push(value)
        continue
      }
      if (!(node instanceof Element)) continue
      const { localName: name } = node
      const atomic =
        node.namespaceURI === container?.namespaceURI && atomicCodes.has(name)
      const paired =
        node.namespaceURI === container?.namespaceURI &&
        (name === "pc" || name === "g")
      if (!atomic && !paired) {
        visit(node)
        continue
      }
      const id =
        node.getAttribute("copyOf") ??
        node.getAttribute("id") ??
        node.getAttribute("startRef") ??
        node.getAttribute("rid")
      const code =
        "<" + name + (id ? ' id="' + id + '"' : "") + (atomic ? "/>" : ">")
      codes.push(code)
      parts.push(code)
      if (paired) {
        visit(node)
        parts.push("</" + name + ">")
      }
    }
  }
  visit(container)
  return { display: parts.join(""), text: text.join(""), codes }
}

function entry(
  location: string,
  source: Element | undefined,
  target: Element | undefined,
  untranslated: boolean
): Translation {
  const original = textAndCodes(source)
  const translation = textAndCodes(target)
  return {
    location,
    source: original.display,
    target: translation.display,
    sourceText: original.text,
    targetText: translation.text,
    sourceCodes: original.codes,
    targetCodes: translation.codes,
    untranslated,
  }
}

export function readXliff(text: string): Translation[] {
  const document = new DOMParser().parseFromString(text, "application/xml")
  const root = document.documentElement
  const version = root?.getAttribute("version") ?? ""
  if (
    root?.localName !== "xliff" ||
    !/^(?:1\.2|2\.\d+)$/.test(version) ||
    document.getElementsByTagNameNS(
      "http://www.mozilla.org/newlayout/xml/parsererror.xml",
      "parsererror"
    ).length
  ) {
    throw new Error("Invalid XLIFF")
  }

  const v2 = version.startsWith("2.")
  const entries: Translation[] = []
  for (const [fileIndex, file] of children(root, "file").entries()) {
    const fileId =
      file.getAttribute("original") ||
      file.getAttribute("id") ||
      String(fileIndex + 1)
    const units = Array.from(
      file.getElementsByTagNameNS(root.namespaceURI, v2 ? "unit" : "trans-unit")
    )
    for (const [index, unit] of units.entries()) {
      if (unit.closest("[translate]")?.getAttribute("translate") === "no")
        continue
      const location =
        fileId + " / " + (unit.getAttribute("id") || String(index + 1))
      if (v2) {
        for (const [segmentIndex, segment] of children(
          unit,
          "segment"
        ).entries()) {
          const segmentId =
            segment.getAttribute("id") || String(segmentIndex + 1)
          entries.push(
            entry(
              location + " / " + segmentId,
              children(segment, "source")[0],
              children(segment, "target")[0],
              segment.getAttribute("state") === "initial"
            )
          )
        }
        continue
      }

      const target = children(unit, "target")[0]
      const untranslated = /^(?:new|needs-translation)$/.test(
        target?.getAttribute("state") ?? ""
      )
      const segmented = children(unit, "seg-source")[0]
      const sourceSegments = segmented
        ? children(segmented, "mrk").filter(
            (item) => item.getAttribute("mtype") === "seg"
          )
        : []
      const targets = (target ? children(target, "mrk") : []).filter(
        (item) => item.getAttribute("mtype") === "seg"
      )
      if (
        sourceSegments.length === 0 ||
        (targets.length === 0 && target?.hasChildNodes())
      ) {
        entries.push(
          entry(location, children(unit, "source")[0], target, untranslated)
        )
        continue
      }
      const byId = new Map(
        targets.map((item) => [item.getAttribute("mid"), item])
      )
      for (const [segmentIndex, segment] of sourceSegments.entries()) {
        const id = segment.getAttribute("mid")
        const indexed = targets[segmentIndex]
        const corresponding = id
          ? (byId.get(id) ??
            (indexed?.hasAttribute("mid") ? undefined : indexed))
          : indexed
        entries.push(
          entry(
            location + " / " + (id || segmentIndex + 1),
            segment,
            corresponding,
            untranslated
          )
        )
      }
    }
  }
  return entries
}
