import {
  defaultTreeAdapter,
  parse,
  type DefaultTreeAdapterTypes,
  type Token,
} from "parse5"

type Edit = { start: number; end: number; text: string }
type AddEdit = (start: number, end: number, text: string) => void

// Comments used by servers, templates, and hydration are part of the source.
const marker =
  /^\s*(?:$|[#!=?$[\]]|\/\$|<!\[endif|\/?ko\b|ng(?:h|hm|etn|tns)\b|v-(?:if|else)\b|teleport\b|\/?react-|svelte\b|\/?lit-(?:part|node)\b)/i

function spacesBefore(source: string, offset: number, boundary: number) {
  let start = offset
  while (start > boundary && /[\t\r\n\f ]/.test(source.charAt(start - 1)))
    start--
  return start
}

function compactTag(
  source: string,
  tag: Token.Location,
  addEdit: AddEdit,
  attributes: Token.Location[] = []
) {
  let lastAttribute = tag.startOffset
  for (const { startOffset, endOffset } of attributes) {
    lastAttribute = Math.max(lastAttribute, endOffset)
    const start = spacesBefore(source, startOffset, tag.startOffset)
    if (start < startOffset) addEdit(start, startOffset, " ")

    const attribute = source.slice(startOffset, endOffset)
    const assignment = /^([^\t\r\n\f =]+)[\t\r\n\f ]*=[\t\r\n\f ]*/.exec(
      attribute
    )
    if (assignment)
      addEdit(
        startOffset,
        startOffset + assignment[0].length,
        `${assignment[1]}=`
      )
  }

  const slash = source[tag.endOffset - 2] === "/"
  const close = tag.endOffset - (slash ? 2 : 1)
  const start = spacesBefore(source, close, lastAttribute)
  if (start < close) {
    // A slash immediately after an unquoted attribute value belongs to that value.
    addEdit(start, close, slash && attributes.length ? " " : "")
  }
}

export function minifyHtml(source: string) {
  const pending: DefaultTreeAdapterTypes.Node[] = [
    parse(source, { sourceCodeLocationInfo: true }),
  ]
  const edits = new Map<number, Edit>()

  function addEdit(start: number, end: number, text: string) {
    if (source.slice(start, end) !== text)
      edits.set(start, { start, end, text })
  }

  while (pending.length > 0) {
    const node = pending.pop()!
    const location = node.sourceCodeLocation
    if (defaultTreeAdapter.isElementNode(node)) {
      const element = node.sourceCodeLocation
      if (element?.startTag) {
        compactTag(
          source,
          element.startTag,
          addEdit,
          Object.values(element.attrs ?? {})
        )
      }
      if (element?.endTag) compactTag(source, element.endTag, addEdit)
    }
    if (
      defaultTreeAdapter.isCommentNode(node) &&
      location &&
      !marker.test(node.data)
    ) {
      const comment = source.slice(location.startOffset, location.endOffset)
      if (comment.startsWith("<!--") && comment.endsWith("-->")) {
        // Keep a token boundary between neighboring text and markup.
        addEdit(location.startOffset, location.endOffset, "<!-- -->")
      }
    }
    if ("content" in node)
      pending.push(node.content as DefaultTreeAdapterTypes.DocumentFragment)
    if ("childNodes" in node) {
      for (const child of node.childNodes) pending.push(child)
    }
  }

  let previous = 0
  const pieces: string[] = []
  for (const { start, end, text } of [...edits.values()].sort(
    (left, right) => left.start - right.start
  )) {
    pieces.push(source.slice(previous, start), text)
    previous = end
  }
  pieces.push(source.slice(previous))
  return pieces.join("")
}
