import { parse, postprocess, preprocess } from "micromark"
import { gfmTaskListItem } from "micromark-extension-gfm-task-list-item"

export type FormatOptions = Readonly<{
  mixedSpacing: boolean
  punctuationSpacing: boolean
}>

export const defaultOptions: FormatOptions = {
  mixedSpacing: true,
  punctuationSpacing: true,
}

const mixedBoundaries =
  /\p{Script=Han}(?=[\p{Script=Latin}\p{Nd}])|[\p{Script=Latin}\p{Nd}]\p{M}*(?=\p{Script=Han})/u
const chinesePunctuation = "[，。！？、；：（）【】《》「」『』〔〕]"
const horizontal = /[ \t\u3000]/
const spaces = `${horizontal.source}+`
const punctuationSpacing = String.raw`(?<=\S)${spaces}(?=${chinesePunctuation})|(?<=${chinesePunctuation})${spaces}(?=\S)`
const bareUrl =
  /(?<![a-z\d+.-])(?:[a-z][a-z\d+.-]*:\/\/|www\.)[^\s<>()\]"`']+/iu
const edits = new RegExp(
  `(${bareUrl.source}(?:${spaces}(?=${chinesePunctuation}))?)|(${mixedBoundaries.source})|${punctuationSpacing}`,
  "giu"
)

const extensions = [gfmTaskListItem()]
const protectedTypes = new Set([
  "autolink",
  "blockQuotePrefix",
  "codeFenced",
  "codeIndented",
  "codeText",
  "definition",
  "htmlFlow",
  "htmlText",
  "listItemPrefix",
  "resource",
])

function markdownProtectedRanges(source: string) {
  // Micromark skips the BOM when counting source offsets.
  const bomOffset = source.startsWith("\uFEFF") ? 1 : 0
  const events = postprocess(
    parse({ extensions })
      .document()
      .write(preprocess()(source, undefined, true))
  )
  const ranges: { start: number; end: number }[] = []

  for (const [index, [phase, token]] of events.entries()) {
    if (phase !== "exit") continue

    let start = token.start.offset + bomOffset
    let end = token.end.offset + bomOffset
    if (token.type === "atxHeadingSequence") {
      while (horizontal.test(source.charAt(start - 1))) start--
      while (horizontal.test(source.charAt(end))) end++
    } else if (token.type === "taskListCheck") {
      while (horizontal.test(source.charAt(end))) end++
    } else if (!protectedTypes.has(token.type)) {
      const isReference =
        (token.type === "link" || token.type === "image") &&
        events[index - 1]?.[1].type !== "resource"
      if (!isReference) continue
    }

    ranges.push({ start, end })
  }

  return ranges.sort((left, right) => left.start - right.start)
}

export function formatText(source: string, options = defaultOptions) {
  if (!options.mixedSpacing && !options.punctuationSpacing) return source

  const ranges = markdownProtectedRanges(source)
  let rangeIndex = 0
  return source.replace(edits, (match, url, mixed, offset: number) => {
    if (url || !(mixed ? options.mixedSpacing : options.punctuationSpacing)) {
      return match
    }

    let range = ranges[rangeIndex]
    while (range && range.end <= offset) {
      range = ranges[++rangeIndex]
    }
    if (range && range.start < offset + match.length) return match

    return mixed ? match + " " : ""
  })
}
