import { diffArrays } from "diff"

function tokenize(text: string) {
  if (typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "word" })
    return Array.from(segmenter.segment(text), ({ segment }) => segment)
  }

  return (
    text.match(
      /\p{N}+(?:[.,٬٫]\p{N}+)*|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|[\p{L}\p{M}]+|\s+|[^\s]/gu
    ) ?? []
  )
}

export function diffPageText(before: string, after: string) {
  return diffArrays(tokenize(before), tokenize(after)).map((change) => ({
    ...change,
    value: change.value.join(""),
  }))
}
