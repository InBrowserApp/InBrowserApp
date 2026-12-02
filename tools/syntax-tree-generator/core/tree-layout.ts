import type { SyntaxNode } from "./syntax-tree"

export const labelFontSize = 17

const padding = 24
const levelGap = 52
const nodeGap = 16

type TreePoint = { x: number; y: number }

export function layoutSyntaxTree(
  tree: SyntaxNode,
  measureLabel: (label: string) => number = () => 0
) {
  const levels = [{ node: tree, depth: 0 }]
  for (const { node, depth } of levels) {
    for (const child of node.children) {
      levels.push({ node: child, depth: depth + 1 })
    }
  }

  const metrics = new Map<
    SyntaxNode,
    { width: number; childrenWidth: number }
  >()
  for (let index = levels.length - 1; index >= 0; index -= 1) {
    const { node } = levels[index]!
    const children = node.children
    const childrenWidth =
      children.reduce((sum, child) => sum + metrics.get(child)!.width, 0) +
      Math.max(0, children.length - 1) * nodeGap
    const estimatedWidth = Array.from(node.label).length * labelFontSize
    const labelWidth = Math.max(estimatedWidth, measureLabel(node.label)) + 8
    metrics.set(node, {
      width: Math.max(childrenWidth, labelWidth),
      childrenWidth,
    })
  }

  const width = metrics.get(tree)!.width + padding * 2
  const height = levels.at(-1)!.depth * levelGap + padding * 2
  const points = new Map<SyntaxNode, TreePoint>([
    [tree, { x: width / 2, y: padding }],
  ])
  const edges: { from: TreePoint; to: TreePoint }[] = []
  const nodes = levels.map(({ node }) => {
    const point = points.get(node)!
    let start = point.x - metrics.get(node)!.childrenWidth / 2
    for (const child of node.children) {
      const childWidth = metrics.get(child)!.width
      const target = { x: start + childWidth / 2, y: point.y + levelGap }
      edges.push({ from: point, to: target })
      points.set(child, target)
      start += childWidth + nodeGap
    }
    return { ...point, label: node.label }
  })

  return { width, height, nodes, edges }
}
