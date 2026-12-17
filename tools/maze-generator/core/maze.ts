export const sizes = {
  small: [8, 10],
  medium: [16, 20],
  large: [28, 35],
} as const
export type Size = keyof typeof sizes

export function generate(size: Size) {
  const [width, height] = sizes[size]
  const count = width * height
  // Each cell remembers the passage by which it was first reached.
  const parent = new Int32Array(count).fill(-1)
  parent[0] = 0
  const stack = [0]
  while (stack.length) {
    const cell = stack.at(-1)!
    const x = cell % width
    const neighbors = [cell - width, cell + width]
    if (x > 0) neighbors.push(cell - 1)
    if (x < width - 1) neighbors.push(cell + 1)
    const available = neighbors.filter((n) => parent[n] === -1)
    if (!available.length) {
      stack.pop()
      continue
    }
    const next = available[Math.floor(Math.random() * available.length)]!
    parent[next] = cell
    stack.push(next)
  }

  function closed(a: number, b: number) {
    return parent[a] !== b && parent[b] !== a
  }
  let walls = "M0 0V" + height + "M1 0H" + width
  for (let i = 0; i < count; i++) {
    const x = (i % width) + 1
    const y = Math.floor(i / width) + 1
    if (x === width || closed(i, i + 1)) walls += `M${x} ${y}v-1`
    if (i !== count - 1 && closed(i, i + width)) walls += `M${x} ${y}h-1`
  }
  const path = [`${width - 0.5},${height}`]
  for (let i = count - 1; i > 0; i = parent[i]!) {
    path.push(`${(i % width) + 0.5},${Math.floor(i / width) + 0.5}`)
  }
  path.push("0.5,0.5", "0.5,0")
  return { size, width, height, walls, points: path.reverse().join(" ") }
}
