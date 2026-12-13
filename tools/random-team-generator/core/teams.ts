export type Mode = "count" | "size"

export function readNames(text: string) {
  return text
    .split(/\r\n?|\n/)
    .map((name) => name.trim())
    .filter(Boolean)
}

export function planTeams(people: number, mode: Mode, input: string) {
  if (people < 2) return { error: "needNames" } as const
  const value = Number(input)
  if (
    !/^\d+$/.test(input) ||
    !Number.isSafeInteger(value) ||
    value < 1 ||
    (mode === "count" && value > people)
  ) {
    return { error: mode === "count" ? "invalidCount" : "invalidSize" } as const
  }

  const count = mode === "count" ? value : Math.ceil(people / value)
  return {
    count,
    smallest: Math.floor(people / count),
    largest: Math.ceil(people / count),
  }
}

export function makeTeams(
  names: string[],
  count: number,
  random = Math.random
) {
  const shuffled = [...names]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const other = shuffled[j]!
    shuffled[j] = shuffled[i]!
    shuffled[i] = other
  }
  const teams = Array.from({ length: count }, (): string[] => [])
  shuffled.forEach((name, index) => teams[index % count]!.push(name))
  return teams
}
