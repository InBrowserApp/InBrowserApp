export const symbols = {
  add: "+",
  subtract: "−",
  multiply: "×",
  divide: "÷",
} as const
export type Operation = keyof typeof symbols
export const operations = Object.keys(symbols) as Operation[]
// Each count must split evenly across one to four operations and fit the smallest pool.
export const counts = [12, 24, 36]
export type Settings = {
  selected: Operation[]
  limit: number
  factor: number
  count: number
}
export const initial: Settings = {
  selected: ["add", "subtract"],
  limit: 20,
  factor: 10,
  count: 24,
}
type Problem = { a: number; b: number; op: Operation; answer: number }

function pool(op: Operation, { limit, factor }: Settings) {
  const items: Problem[] = []
  const max = op === "add" || op === "subtract" ? limit : factor
  for (let x = 1; x <= max; x++) {
    const end = op === "add" ? max - x : op === "subtract" ? x : max
    for (let y = 1; y <= end; y++) {
      switch (op) {
        case "add":
          items.push({ a: x, b: y, op, answer: x + y })
          break
        case "subtract":
          items.push({ a: x, b: y, op, answer: x - y })
          break
        case "multiply":
          items.push({ a: x, b: y, op, answer: x * y })
          break
        case "divide":
          items.push({ a: x * y, b: y, op, answer: x })
          break
      }
    }
  }
  return items
}

// Partial Fisher–Yates sampling avoids retries, even for small fact sets.
function sample(items: Problem[], n: number) {
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(Math.random() * (items.length - i))
    ;[items[i], items[j]] = [items[j]!, items[i]!]
  }
  return items.slice(0, n)
}
export function generate(settings: Settings) {
  const { selected, count } = settings
  const problems = selected.flatMap((op) =>
    sample(pool(op, settings), count / selected.length)
  )
  return sample(problems, problems.length)
}
