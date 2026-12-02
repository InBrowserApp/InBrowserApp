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

function withoutBoilerplate(original: Fingerprint[], revised: Fingerprint[]) {
  const pageCount = original.length + revised.length
  const frequencies = new Map<string, number>()
  for (const page of [...original, ...revised]) {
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
  return [original.map(clean), revised.map(clean)] as const
}

function findMatch(
  page: Fingerprint,
  candidates: Fingerprint[],
  start: number,
  count: number,
  threshold: number
) {
  let best = threshold
  let skip = 0
  for (let i = 1; i < count; i++) {
    const score = similarity(page, candidates[start + i]!)
    if (score > best) {
      skip = i
      best = score
    }
  }
  return { skip, score: best }
}

export function alignPages(
  original: Fingerprint[],
  revised: Fingerprint[]
): PagePair[] {
  const pairs: PagePair[] = []
  const [leftPages, rightPages] = withoutBoilerplate(original, revised)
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

  function flushChanges() {
    while (removed && added) {
      const a = leftPages[left]!
      const b = rightPages[right]!
      const currentScore = similarity(a, b)
      if (a.key !== b.key && currentScore < 0.82) {
        // Match an edited page across an insertion or removal when its
        // text or visual structure is a clearer match than page order alone.
        const threshold = Math.max(0.35, currentScore + 0.18)
        const nextRevised = findMatch(a, rightPages, right, added, threshold)
        const nextOriginal = findMatch(b, leftPages, left, removed, threshold)
        if (nextOriginal.score > nextRevised.score) {
          for (let i = 0; i < nextOriginal.skip; i++) removePage()
        } else {
          for (let i = 0; i < nextRevised.skip; i++) addPage()
        }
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
    // White spacers can move across edited pages. Match them inside the span
    // between unchanged content anchors.
    comparator: (a, b) => !a.blank && !b.blank && a.key === b.key,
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
