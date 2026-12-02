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

function findMatch(
  page: Fingerprint,
  candidates: Fingerprint[],
  start: number,
  count: number,
  threshold: number,
  canSkip: (offset: number) => boolean
) {
  let best = threshold
  let skip = 0
  for (let i = 1; i < count; i++) {
    const score = similarity(page, candidates[start + i]!)
    if (score > best && canSkip(i)) {
      skip = i
      best = score
    }
  }
  return { skip, score: best }
}

function exactOffset(
  page: Fingerprint,
  candidates: Fingerprint[],
  start: number,
  surplus: number
) {
  for (let i = 1; i <= surplus; i++) {
    if (candidates[start + i]!.key === page.key) return i
  }
  return 0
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

  function removePage() {
    pairs.push({ original: ++left, revised: undefined, status: "removed" })
    removed--
  }

  function addPage() {
    pairs.push({ original: undefined, revised: ++right, status: "added" })
    added--
  }

  function canSkip(offset: number) {
    // In an equal-length span, keep an exact repeated page at its current
    // position instead of trading an adjacent edit for an insertion/removal.
    return (
      removed !== added ||
      original[left + offset]!.key !== revised[right + offset]!.key
    )
  }

  function flushChanges() {
    while (removed && added) {
      const a = leftPages[left]!
      const b = rightPages[right]!
      if (a.key !== b.key) {
        // Keep an exact repeated page when the span contains spare pages.
        let skipOriginal = exactOffset(b, original, left, removed - added)
        let skipRevised = exactOffset(a, revised, right, added - removed)
        const currentScore = similarity(a, b)
        if (!skipOriginal && !skipRevised && currentScore < 0.82) {
          // Match an edited page across an insertion or removal when text
          // or visual structure is a clearer match than page order alone.
          const threshold = Math.max(0.35, currentScore + 0.18)
          const nextRevised = findMatch(
            a,
            rightPages,
            right,
            added,
            threshold,
            canSkip
          )
          const nextOriginal = findMatch(
            b,
            leftPages,
            left,
            removed,
            threshold,
            canSkip
          )
          if (nextOriginal.score > nextRevised.score)
            skipOriginal = nextOriginal.skip
          else skipRevised = nextRevised.skip
        }
        for (let i = 0; i < skipOriginal; i++) removePage()
        for (let i = 0; i < skipRevised; i++) addPage()
      }
      const status =
        original[left]!.key === revised[right]!.key ? "same" : "changed"
      pairs.push({ original: ++left, revised: ++right, status })
      removed--
      added--
    }
    while (removed) removePage()
    while (added) addPage()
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
