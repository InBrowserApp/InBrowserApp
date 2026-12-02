import type { SyntaxNode } from "./syntax-tree"

const padding = 24
const levelGap = 52
const nodeGap = 16

type TreePoint = { x: number; y: number }

export function layoutSyntaxTree(tree: SyntaxNode) {
  const levels = [{ node: tree, depth: 0 }]
  for (const { node, depth } of levels) {
    for (const child of node.children) {
      levels.push({ node: child, depth: depth + 1 })
    }
  }

  const spans = new Map<SyntaxNode, number>()
  const childSpans = new Map<SyntaxNode, number>()
  for (let index = levels.length - 1; index >= 0; index -= 1) {
    const { node } = levels[index]
    const children = node.children
    const childrenWidth = children.reduce(
      (sum, child) => sum + spans.get(child)!,
      0
    )
    const span = childrenWidth + Math.max(0, children.length - 1) * nodeGap
    childSpans.set(node, span)
    spans.set(node, Math.max(span, Array.from(node.label).length * 17 + 8))
  }

  const width = spans.get(tree)! + padding * 2
  const height = levels.at(-1)!.depth * levelGap + padding * 2
  const points = new Map<SyntaxNode, TreePoint>([
    [tree, { x: width / 2, y: padding }],
  ])
  const edges: { from: TreePoint; to: TreePoint }[] = []
  const nodes = levels.map(({ node }) => {
    const point = points.get(node)!
    let start = point.x - childSpans.get(node)! / 2
    for (const child of node.children) {
      const span = spans.get(child)!
      const target = { x: start + span / 2, y: point.y + levelGap }
      edges.push({ from: point, to: target })
      points.set(child, target)
      start += span + nodeGap
    }
    return { ...point, label: node.label }
  })

  return { width, height, nodes, edges }
}
