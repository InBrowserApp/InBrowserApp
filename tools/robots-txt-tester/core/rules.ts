export const maxBytes = 500 * 1024
const encoder = new TextEncoder()
const token = /^(?:[a-z0-9_-]+|\*)$/i

type Rule = {
  line: number
  allow: boolean
  pattern: string
  priority: number
  text: string
}
type Group = { agents: Set<string>; rules: Rule[] }

// Decode only unreserved ASCII. Encoded slashes and wildcard characters stay literal.
function normalize(path: string) {
  return path.replace(/%[a-f\d]{2}|[^!-~]/giu, (part) => {
    if (!part.startsWith("%"))
      return Array.from(
        encoder.encode(part),
        (b) => "%" + b.toString(16).padStart(2, "0").toUpperCase()
      ).join("")
    const char = String.fromCharCode(Number.parseInt(part.slice(1), 16))
    return /[a-z0-9._~-]/i.test(char) ? char : part.toUpperCase()
  })
}

export function parseRules(source: string) {
  if (!source.trim()) return { error: "empty" } as const
  if (encoder.encode(source).length > maxBytes)
    return { error: "large" } as const
  const groups: Group[] = []
  let group: Group | undefined
  let hasRules = false
  let ignored: number | undefined
  for (const [index, raw] of source.split(/\r\n?|\n/).entries()) {
    const text = raw.split("#", 1)[0]!.trim()
    if (!text) continue
    const colon = text.indexOf(":")
    if (colon <= 0) {
      ignored ??= index + 1
      continue
    }
    const field = text.slice(0, colon).trim().toLowerCase()
    const value = text.slice(colon + 1).trim()
    if (field === "user-agent") {
      if (!group || hasRules) {
        group = { agents: new Set(), rules: [] }
        groups.push(group)
        hasRules = false
      }
      if (token.test(value)) group.agents.add(value.toLowerCase())
      else ignored ??= index + 1
    } else if (field === "allow" || field === "disallow") {
      hasRules = true
      if (!value) continue
      if (!group?.agents.size || !value.startsWith("/")) {
        ignored ??= index + 1
        continue
      }
      const pattern = normalize(value)
      group.rules.push({
        line: index + 1,
        allow: field === "allow",
        pattern,
        priority: literal(pattern).length,
        text,
      })
    }
  }
  if (!groups.some((g) => g.agents.size))
    return { error: "invalidSource" } as const
  return { groups, ignored }
}

function pathOf(input: string) {
  if (!/^(?:https?:\/\/|\/)/i.test(input)) return null
  try {
    const url = new URL(
      input.startsWith("/") ? "https://example.org" + input : input
    )
    if (url.username || url.password) return null
    // URL.search loses a bare question mark.
    return normalize(url.href.slice(url.origin.length).split("#", 1)[0]!)
  } catch {
    return null
  }
}

// RFC 9309 Figure 6. Decode literal operators only after splitting the pattern.
function literal(value: string) {
  return value.replaceAll("%2A", "*").replaceAll("%24", "$")
}

// Match wildcard-separated literals in order, without building a user-controlled regexp.
function matches(path: string, pattern: string) {
  const end = pattern.endsWith("$")
  const parts = (end ? pattern.slice(0, -1) : pattern).split("*").map(literal)
  const first = parts[0]!
  if (parts.length === 1) return end ? path === first : path.startsWith(first)
  if (!path.startsWith(first)) return false
  let offset = first.length
  const tail = end ? parts.pop()! : ""
  for (let i = 1; i < parts.length; i++) {
    const part = parts[i]!
    const found = path.indexOf(part, offset)
    if (found < 0) return false
    offset = found + part.length
  }
  return offset + tail.length <= path.length && path.endsWith(tail)
}

export function testUrl(
  file: ReturnType<typeof parseRules>,
  input: string,
  agent: string
) {
  if (file.error) return { error: file.error }
  const name = agent.trim().toLowerCase()
  if (!token.test(name)) return { error: "invalidAgent" } as const
  if (!input.trim()) return { error: "empty" } as const
  const path = pathOf(input.trim())
  if (!path) return { error: "invalidUrl" } as const
  const target = literal(path)
  const selected = file.groups.some((g) => g.agents.has(name)) ? name : "*"
  let rule: Rule | undefined
  let group: string | undefined
  for (const g of file.groups) {
    if (!g.agents.has(selected)) continue
    group = selected === "*" ? "*" : agent.trim()
    for (const r of g.rules) {
      const wins =
        !rule ||
        r.priority > rule.priority ||
        (r.priority === rule.priority && r.allow && !rule.allow)
      if (wins && matches(target, r.pattern)) rule = r
    }
  }
  const robots = path === "/robots.txt"
  return {
    path,
    group,
    ignored: file.ignored,
    rule: robots ? undefined : rule,
    reason: robots ? "robots" : group ? "noMatch" : "noGroup",
  } as const
}
