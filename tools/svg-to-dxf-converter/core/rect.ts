const pixelsPerUnit = new Map([
  ["in", 96],
  ["cm", 96 / 2.54],
  ["mm", 96 / 25.4],
  ["q", 96 / 101.6],
  ["pt", 96 / 72],
  ["pc", 16],
])

function length(value: string) {
  const scale =
    pixelsPerUnit.get(value.match(/[a-z]+$/i)?.[0].toLowerCase() ?? "") ?? 1
  return Number.parseFloat(value) * scale
}

export function clampRect(node: SVGElement) {
  const width = length(node.getAttribute("width")!)
  const height = length(node.getAttribute("height")!)
  const readRadius = (key: string) => {
    const value = length(node.getAttribute(key)?.trim() ?? "")
    return value >= 0 ? value : undefined
  }
  const rx = readRadius("rx")
  const ry = readRadius("ry")
  const x = rx ?? ry ?? 0
  const y = ry ?? rx ?? 0
  node.setAttribute("rx", String(y ? Math.min(x, width / 2) : 0))
  node.setAttribute("ry", String(x ? Math.min(y, height / 2) : 0))
}
