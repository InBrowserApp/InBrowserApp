export type Pair = [string, string]

function nameKey(name: string) {
  return name
    .replace(/[\p{Default_Ignorable_Code_Point}\p{Cc}]/gu, "")
    .trim()
    .replace(/\s+/gu, " ")
    .normalize()
    .toLowerCase()
}

export function roster(text: string, excluded: Pair[] = []) {
  const names = text
    .split(/\r\n?|\n/)
    .map((row) => row.trim().normalize())
    .filter((name) => /[^\s\p{Cc}\p{Default_Ignorable_Code_Point}]/u.test(name))
  if (names.length > 100 || names.some((name) => Array.from(name).length > 80))
    return { error: "limit" } as const
  if (text.includes("\t") || names.some((name) => name.startsWith('"')))
    return { error: "invalid" } as const
  const display = new Map(names.map((name) => [nameKey(name), name]))
  if (display.size !== names.length) return { error: "duplicate" } as const
  const pairs: Pair[] = []
  for (const [left, right] of excluded) {
    const a = display.get(nameKey(left))
    const b = display.get(nameKey(right))
    if (a && b) pairs.push([a, b])
  }
  return { names, pairs }
}

function shuffle<T>(items: T[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j]!, items[i]!]
  }
  return items
}

export function draw(names: string[], pairs: Pair[]) {
  const allowed = new Map(
    names.map((name) => [
      name,
      new Set(names.filter((other) => other !== name)),
    ])
  )
  for (const [a, b] of pairs) {
    allowed.get(a)!.delete(b)
    allowed.get(b)!.delete(a)
  }
  const choices = new Map(
    names.map((name) => [name, shuffle([...allowed.get(name)!])])
  )
  const giverFor = new Map<string, string>()
  // Reassign an earlier giver when their recipient is the only choice left.
  function assign(giver: string, seen: Set<string>): boolean {
    for (const person of choices.get(giver)!) {
      if (seen.has(person)) continue
      seen.add(person)
      const previous = giverFor.get(person)
      if (!previous || assign(previous, seen)) {
        giverFor.set(person, giver)
        return true
      }
    }
    return false
  }
  for (const giver of shuffle([...names])) {
    if (!assign(giver, new Set())) return null
  }
  return new Map([...giverFor].map(([recipient, giver]) => [giver, recipient]))
}
