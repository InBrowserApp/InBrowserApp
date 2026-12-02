import type { Word } from "./conllu"

const padding = 12
const laneSpacing = 34
export const fontSize = 16

export function layoutTree(
  words: readonly Word[],
  measure: (label: string) => number = () => 0
) {
  let width = padding
  const nodes = words.map((word) => {
    const span =
      Math.max(
        44,
        Array.from(word.form).length * 11,
        Array.from(word.relation).length * 9,
        measure(word.form),
        measure(word.relation) * 0.75
      ) + 16
    const x = width + span / 2
    width += span
    return { ...word, x }
  })
  width += padding

  const byId = new Map(nodes.map((node) => [node.id, node]))
  const links = nodes
    .flatMap((node) => {
      const parent = byId.get(node.head ?? 0)
      if (!parent || parent.id === node.id) return []
      return [{ from: parent.x, to: node.x, id: node.id, label: node.relation }]
    })
    .sort((a, b) => Math.abs(a.from - a.to) - Math.abs(b.from - b.to))

  const occupied: { left: number; right: number }[][] = []
  const arcs = links.map((link) => {
    const left = Math.min(link.from, link.to)
    const right = Math.max(link.from, link.to)
    let lane = occupied.findIndex((segments) =>
      segments.every(
        (segment) => left >= segment.right || right <= segment.left
      )
    )
    if (lane === -1) {
      lane = occupied.length
      occupied.push([])
    }
    occupied[lane]!.push({ left, right })
    return { ...link, lane }
  })

  return {
    width,
    baseline: occupied.length * laneSpacing + 36,
    nodes,
    arcs,
    laneSpacing,
  }
}
