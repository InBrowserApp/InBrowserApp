export type FormatOptions = Readonly<{
  mixedSpacing: boolean
  punctuationSpacing: boolean
}>

export const defaultOptions: FormatOptions = {
  mixedSpacing: true,
  punctuationSpacing: true,
}

const mixedBoundaries =
  /\p{Script=Han}(?=[\p{Script=Latin}\p{Nd}])|[\p{Script=Latin}\p{Nd}]\p{M}*(?=\p{Script=Han})/gu
const spaceBeforePunctuation =
  /(?<=\S)[ \t\u3000]+(?=[，。！？、；：（）【】《》「」『』〔〕])/gu
const spaceAfterPunctuation =
  /(?<=[，。！？、；：（）【】《》「」『』〔〕])[ \t\u3000]+(?=\S)/gu
const protectedInline =
  /(?<!`)(`+)(?!`).*?(?<!`)\1(?!`)|\]\((?:[^()\\]|\\.|\([^()]*\))*\)|<[^<>]+>|(?<![a-z\d+.-])(?:[a-z][a-z\d+.-]*:\/\/|www\.)[^\s<>()\]"`']+/giu
const fenceMarker = /^(?:[ \t]*>[ \t]?)*[ \t]*(`{3,}|~{3,})(.*)$/
const linkDefinition =
  /^ {0,3}\[(?!\^)[^\]\r\n]+\]:[ \t]*(?:\r?\n[ \t]*)?[^\r\n]*/

const inlineEdits = new RegExp(
  `${linkDefinition.source}|${protectedInline.source}|(${mixedBoundaries.source})|(${spaceBeforePunctuation.source}|${spaceAfterPunctuation.source})`,
  "gimu"
)

function formatProse(text: string, options: FormatOptions) {
  // Match complete code and links before applying spacing edits.
  return text.replace(inlineEdits, (match, _backticks, mixed, punctuation) => {
    if (mixed && options.mixedSpacing) return match + " "
    if (punctuation && options.punctuationSpacing) return ""
    return match
  })
}

export function formatText(source: string, options = defaultOptions) {
  const lines = source.split(/(\r\n|\r|\n)/)
  let fence = ""
  let prose = ""
  let result = ""

  for (let index = 0; index < lines.length; index += 2) {
    const line = lines[index]!
    const fullLine = line + (lines[index + 1] ?? "")
    const match = fenceMarker.exec(line)
    const marker = match?.[1]
    const suffix = match?.[2]

    const inFence = Boolean(fence)
    if (inFence) {
      if (
        marker &&
        marker[0] === fence[0] &&
        marker.length >= fence.length &&
        !suffix!.trim()
      ) {
        fence = ""
      }
    } else if (marker && (marker[0] !== "`" || !suffix!.includes("`"))) {
      fence = marker
    }

    if (inFence || fence) {
      result += formatProse(prose, options) + fullLine
      prose = ""
    } else {
      prose += fullLine
    }
  }

  return result + formatProse(prose, options)
}
