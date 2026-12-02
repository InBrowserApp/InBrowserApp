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

function similarity(a: ReadonlySet<string>, b: ReadonlySet<string>) {
  let overlap = 0
  for (const word of a) if (b.has(word)) overlap++
  return overlap / (a.size + b.size - overlap || 1)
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
    const score = similarity(page.terms, candidates[start + i]!.terms)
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
      const a = original[left]!
      const b = revised[right]!
      const currentScore = similarity(a.terms, b.terms)
      if (currentScore < 0.65) {
        // Match an edited page across an insertion or removal when its
        // selectable text provides a clearer match than page order alone.
        const threshold = Math.max(0.35, currentScore + 0.18)
        const nextRevised = findMatch(a, revised, right, added, threshold)
        const nextOriginal = findMatch(b, original, left, removed, threshold)
        if (nextOriginal.score > nextRevised.score) {
          for (let i = 0; i < nextOriginal.skip; i++) removePage()
        } else {
          for (let i = 0; i < nextRevised.skip; i++) addPage()
        }
      }
      pairs.push({ original: ++left, revised: ++right, status: "changed" })
      removed--
      added--
    }
    while (removed) removePage()
    while (added) addPage()
  }

  for (const chunk of diffArrays(original, revised, {
    comparator: (a, b) => a.key === b.key,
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
