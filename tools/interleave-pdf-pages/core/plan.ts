export type Side = { count: number; reverse: boolean }
export type Sheet = { side: 0 | 1; index: number; output: number }

export function pairs(front: Side, back: Side) {
  let output = 0
  function take(
    side: 0 | 1,
    { count, reverse }: Side,
    row: number
  ): Sheet | null {
    if (row >= count) return null
    return { side, index: reverse ? count - row - 1 : row, output: ++output }
  }
  return Array.from({ length: Math.max(front.count, back.count) }, (_, i) => [
    take(0, front, i),
    take(1, back, i),
  ])
}
