const elements = new Set(
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(
    " "
  )
)

type Counts = Map<string, bigint>

function add(counts: Counts, element: string, amount: bigint) {
  counts.set(element, (counts.get(element) ?? 0n) + amount)
}

function merge(counts: Counts, group: Counts, multiplier: bigint) {
  for (const [element, count] of group) add(counts, element, count * multiplier)
}

function parseGroup(formula: string): Counts | null {
  const chunks = formula.match(/[A-Z][a-z]?|[1-9][0-9]*|[()[\]]/g) ?? []
  if (chunks.join("") !== formula) return null

  const root: Counts = new Map()
  const stack = [{ counts: root, close: "" }]
  for (let index = 0; index < chunks.length; index++) {
    const token = chunks[index]!
    if (token === "(" || token === "[") {
      stack.push({ counts: new Map(), close: token === "(" ? ")" : "]" })
      continue
    }
    const current = stack.at(-1)!
    const next = chunks[index + 1] ?? ""
    const hasCount = /^\d/.test(next)
    const multiplier = hasCount ? BigInt(next) : 1n
    if (elements.has(token)) {
      add(current.counts, token, multiplier)
    } else if (token === current.close && current.counts.size > 0) {
      stack.pop()
      merge(stack.at(-1)!.counts, current.counts, multiplier)
    } else {
      return null
    }
    if (hasCount) index++
  }
  return stack.length === 1 && root.size > 0 ? root : null
}

export function parseFormula(source: string): Counts | null {
  const result: Counts = new Map()
  const formula = normalizeSubscripts(source.trim()).replace(
    /\s*\((?:aq|s|l|g)\)$/,
    ""
  )
  const parts = formula.split(/[.·]/)
  for (const [index, section] of parts.entries()) {
    const part = section.trim()
    const prefix = index > 0 ? part.match(/^[1-9][0-9]*/) : null
    const group = parseGroup(part.slice(prefix?.[0].length ?? 0).trim())
    if (!group) return null
    merge(result, group, prefix ? BigInt(prefix[0]) : 1n)
  }
  return result
}

export function normalizeSubscripts(value: string) {
  return value.replace(/[₀-₉]/g, (digit) =>
    String(digit.charCodeAt(0) - "₀".charCodeAt(0))
  )
}
