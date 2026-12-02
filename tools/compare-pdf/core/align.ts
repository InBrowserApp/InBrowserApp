import { diffArrays } from "diff"
import type { Fingerprint, PagePair } from "../types"

export function words(text: string) {
  return new Set(
    text
      .toLowerCase()
      .match(
        /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|[\p{L}\p{N}]+/gu
      )
  )
}

function textSimilarity(a: ReadonlySet<string>, b: ReadonlySet<string>) {
  let overlap = 0
  for (const word of a) if (b.has(word)) overlap++
  return overlap / (a.size + b.size - overlap)
}

function similarity(a: Fingerprint, b: Fingerprint) {
  if (a.terms.size && b.terms.size) return textSimilarity(a.terms, b.terms)

  let overlap = 0
  let union = 0
  for (let i = 0; i < a.ink.length; i++) {
    overlap += Math.min(a.ink[i]!, b.ink[i]!)
    union += Math.max(a.ink[i]!, b.ink[i]!)
  }
  return overlap / (union || 1)
}

function preparePages(original: Fingerprint[], revised: Fingerprint[]) {
  const pageCount = original.length + revised.length
  const frequencies = new Map<string, number>()
  const occurrences = new Map<string, number>()
  for (const page of [...original, ...revised]) {
    occurrences.set(page.key, (occurrences.get(page.key) ?? 0) + 1)
    for (const term of page.terms) {
      frequencies.set(term, (frequencies.get(term) ?? 0) + 1)
    }
  }
  // Terms repeated across most pages should not outweigh a page's body.
  const threshold = Math.max(4, Math.ceil(0.7 * pageCount))
  const clean = (page: Fingerprint) => ({
    ...page,
    terms: new Set(
      [...page.terms].filter((term) => frequencies.get(term)! < threshold)
    ),
  })
  return {
    leftPages: original.map(clean),
    rightPages: revised.map(clean),
    occurrences,
  }
}

function alignSpan(
  original: Fingerprint[],
  revised: Fingerprint[],
  originalOffset: number,
  revisedOffset: number
) {
  // Pair unrelated pages by order when evidence is weak. An insertion and
  // deletion together cost more than replacing one page, but strong matches
  // can justify the gaps. Store only the choices and two rows of scores.
  const replacement = 1000
  const gap = 550
  const match = 0
  const insert = 1
  const remove = 2
  const width = revised.length
  const choices = new Uint8Array(original.length * width)
  let following = new Float64Array(width + 1)
  let current = new Float64Array(width + 1)
  for (let column = 0; column < width; column++) {
    following[column] = (width - column) * gap
  }
  for (let row = original.length - 1; row >= 0; row--) {
    const before = original[row]!
    current[width] = (original.length - row) * gap
    for (let column = width - 1; column >= 0; column--) {
      const after = revised[column]!
      let difference: number
      if (before.key === after.key) {
        // A white spacer is weaker evidence than nearby matching content.
        difference = before.blank ? gap : 0
      } else {
        difference = Math.max(
          1,
          replacement - Math.round(replacement * similarity(before, after))
        )
      }
      let cost = following[column + 1]! + difference
      let choice = match
      if (current[column + 1]! + gap < cost) {
        cost = current[column + 1]! + gap
        choice = insert
      }
      if (following[column]! + gap < cost) {
        cost = following[column]! + gap
        choice = remove
      }
      current[column] = cost
      choices[row * width + column] = choice
    }
    const previous = following
    following = current
    current = previous
  }

  const pairs: PagePair[] = []
  let left = 0
  let right = 0
  while (left < original.length || right < width) {
    const choice = choices[left * width + right]
    if (left === original.length || (right < width && choice === insert)) {
      pairs.push({
        original: undefined,
        revised: revisedOffset + ++right,
        status: "added",
      })
    } else if (right === width || choice === remove) {
      pairs.push({
        original: originalOffset + ++left,
        revised: undefined,
        status: "removed",
      })
    } else {
      const status =
        original[left]!.key === revised[right]!.key ? "same" : "changed"
      pairs.push({
        original: originalOffset + ++left,
        revised: revisedOffset + ++right,
        status,
      })
    }
  }
  return pairs
}

export function alignPages(
  original: Fingerprint[],
  revised: Fingerprint[]
): PagePair[] {
  const pairs: PagePair[] = []
  const { leftPages, rightPages, occurrences } = preparePages(original, revised)
  let left = 0
  let right = 0
  let removed = 0
  let added = 0

  function flushChanges() {
    const span = alignSpan(
      leftPages.slice(left, left + removed),
      rightPages.slice(right, right + added),
      left,
      right
    )
    for (const pair of span) pairs.push(pair)
    left += removed
    right += added
    removed = added = 0
  }

  for (const chunk of diffArrays(original, revised, {
    // Match identical copies and white spacers inside each span so that
    // ambiguous anchors cannot turn nearby edits into insertions or removals.
    comparator: (a, b) =>
      a.key === b.key && !a.blank && occurrences.get(a.key) === 2,
  })) {
    if (chunk.removed) removed += chunk.value.length
    else if (chunk.added) added += chunk.value.length
    else {
      flushChanges()
      for (const _page of chunk.value) {
        pairs.push({ original: ++left, revised: ++right, status: "same" })
      }
    }
  }
  flushChanges()
  return pairs
}
