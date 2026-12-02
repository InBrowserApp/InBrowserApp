export type Properties = Record<string, string[]>

type SourceNode = {
  parent: number | null
  children: number[]
  raw: Properties
}

type Tree = {
  parent: number | null
  last: number | null
  branched: boolean
}

function* tokenize(source: string) {
  const token = /\s*([();]|[A-Z]+|\[(?:[^\\\]]|\\[^])*\])/y
  while (token.lastIndex < source.length) {
    const start = token.lastIndex
    const match = token.exec(source)
    if (!match) {
      if (source.slice(start).trim()) yield null
      return
    }
    yield match[1]!
  }
}

function decodeValue(raw: string) {
  return raw
    .replace(/\r\n|\n\r|\r/g, "\n")
    .replace(/\\([^])/g, (_, escaped: string) =>
      escaped === "\n" ? "" : escaped
    )
}

export function decodeProperties(raw: Properties): Properties {
  return Object.fromEntries(
    Object.entries(raw).map(([key, values]) => [key, values.map(decodeValue)])
  )
}

export function decodeFile(input: ArrayBuffer) {
  // The root charset identifier and its value use ASCII in legacy SGF files.
  const latin = new TextDecoder("iso-8859-1").decode(input)
  const header = tokenize(latin)
  header.next()
  header.next()
  for (const token of header) {
    if (!token || token === "(" || token === ")" || token === ";") break
    if (token === "CA") {
      const value = header.next().value
      if (!value?.startsWith("[")) break
      const encoding = decodeValue(value.slice(1, -1))
      return new TextDecoder(encoding, { fatal: true }).decode(input)
    }
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(input)
  } catch {
    return latin
  }
}

export function parseSgf(source: string): SourceNode[] | null {
  const trees: Tree[] = []
  const nodes: SourceNode[] = []
  let property: string[] | undefined

  for (const token of tokenize(source)) {
    if (!token) return null
    const tree = trees.at(-1)
    if (token.startsWith("[")) {
      if (!property) return null
      property.push(token.slice(1, -1))
      continue
    }
    if (property?.length === 0) return null
    property = undefined

    if (token === "(") {
      // A variation attaches to the last node of a nonempty sequence.
      if (tree ? tree.last === null : nodes.length > 0) return null
      if (tree) tree.branched = true
      trees.push({ parent: tree?.last ?? null, last: null, branched: false })
    } else if (token === ")") {
      if (!tree || tree.last === null) return null
      trees.pop()
    } else {
      if (!tree || tree.branched) return null
      if (token === ";") {
        const id = nodes.length
        const parent = tree.last ?? tree.parent
        nodes.push({ parent, children: [], raw: {} })
        if (parent !== null) nodes[parent]!.children.push(id)
        tree.last = id
      } else {
        if (tree.last === null) return null
        const raw = nodes[tree.last]!.raw
        if (Object.hasOwn(raw, token)) return null
        property = raw[token] = []
      }
    }
  }
  return trees.length || !nodes.length ? null : nodes
}

function escapeValue(value: string) {
  return value.replace(/[\\\]]/g, "\\$&")
}

type OutputNode = { children: number[]; data: Properties; raw?: Properties }

export function stringifySgf(nodes: readonly OutputNode[]) {
  const pending: (number | string)[] = [")", 0, "(\n"]
  const output: string[] = []

  while (pending.length) {
    const next = pending.pop()!
    if (typeof next === "string") {
      output.push(next)
      continue
    }
    const { children, data, raw } = nodes[next]!
    const properties = next === 0 ? { ...data, CA: ["UTF-8"] } : data
    output.push(";")
    for (const [key, values] of Object.entries(properties)) {
      const stored = next === 0 && key === "CA" ? undefined : raw?.[key]
      output.push(key, "[", (stored ?? values.map(escapeValue)).join("]["), "]")
    }
    output.push("\n")
    if (children.length === 1) pending.push(children[0]!)
    else {
      for (let index = children.length - 1; index >= 0; index--) {
        pending.push(")\n", children[index]!, "(\n")
      }
    }
  }
  return output.join("")
}
