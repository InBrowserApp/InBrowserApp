export function position(text: string, i: number) {
  return text
    .replace("{row}", String(Math.floor(i / 9) + 1))
    .replace("{column}", String((i % 9) + 1))
}
export function put(grid: string, index: number, digit: string) {
  return grid.slice(0, index) + digit + grid.slice(index + 1)
}

export function arrowTarget(selected: number, key: string) {
  const offsets: Record<string, number> = {
    ArrowUp: -9,
    ArrowDown: 9,
    ArrowLeft: -1,
    ArrowRight: 1,
  }
  const delta = offsets[key]
  if (!delta) return
  const next = selected + delta
  if (
    next >= 0 &&
    next < 81 &&
    (Math.abs(delta) === 9 || Math.floor(next / 9) === Math.floor(selected / 9))
  )
    return next
  return selected
}
