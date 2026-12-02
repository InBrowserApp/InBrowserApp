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
    const labelWidth = Math.max(
      Array.from(word.relation).length * 9,
      measure(word.relation) * 0.75
    )
    const span =
      Math.max(
        44,
        Array.from(word.form).length * 11,
        measure(word.form),
        labelWidth
      ) + 16
    const x = width + span / 2
    width += span
    return { ...word, x, labelWidth }
  })
  width += padding

  const byId = new Map(nodes.map((node) => [node.id, node]))
  const links = nodes
    .flatMap((node) => {
      const parent = byId.get(node.head ?? 0)
      if (!parent || parent.id === node.id) return []
      return [
        {
          from: parent.x,
          to: node.x,
          id: node.id,
          label: node.relation,
          labelWidth: node.labelWidth,
        },
      ]
    })
    .sort((a, b) => Math.abs(a.from - a.to) - Math.abs(b.from - b.to))

  const occupied: { left: number; right: number }[][] = []
  let minX = 0
  const arcs = links.map(({ labelWidth, ...link }) => {
    const center = (link.from + link.to) / 2
    const labelLeft = center - labelWidth / 2
    const labelRight = center + labelWidth / 2
    const left = Math.min(link.from, link.to, labelLeft)
    const right = Math.max(link.from, link.to, labelRight)
    minX = Math.min(minX, labelLeft - padding)
    width = Math.max(width, labelRight + padding)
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
    minX,
    width: width - minX,
    baseline: occupied.length * laneSpacing + 36,
    nodes,
    arcs,
    laneSpacing,
  }
}
