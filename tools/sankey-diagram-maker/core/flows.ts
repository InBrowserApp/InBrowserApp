/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

type Account = {
  id: number
  name: string
  incoming: Decimal
  outgoing: Decimal
  next: Map<Account, Decimal>
  stage: number
}

function reaches(start: Account, end: Account) {
  const pending = new Set([start])
  for (const node of pending) {
    if (node === end) return true
    for (const target of node.next.keys()) pending.add(target)
  }
  return false
}

function setStage(node: Account, stage: number) {
  if (node.stage >= stage) return
  node.stage = stage
  for (const target of node.next.keys()) setStage(target, stage + 1)
}

export function analyze(text: string, title: string, lang: string) {
  const limit = { kind: "limit", field: "data" } as const
  if (title.length > 90 || Array.from(title).length > 45)
    return { kind: "limit", field: "title" } as const
  if (text.length > 5000) return limit
  const accounts = new Map<string, Account>()
  const zero = new Decimal(0)
  function account(name: string) {
    let node = accounts.get(name)
    if (!node) {
      node = {
        id: accounts.size,
        name,
        incoming: zero,
        outgoing: zero,
        next: new Map(),
        stage: -1,
      }
      accounts.set(name, node)
    }
    return node
  }
  let count = 0
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    if (++count > 32) return limit
    const invalid = { kind: "invalid", line: index + 1 } as const
    const tab = line.includes("\t")
    const parts = tab
      ? line.split("\t")
      : /^([^[\]]+)\[([^[\]]+)\]([^[\]]+)$/.exec(line)?.slice(1)
    if (parts?.length !== 3) return invalid
    const from = parts[0]!.trim()
    const to = parts[tab ? 1 : 2]!.trim()
    if (!from || !to) return invalid
    if (Array.from(from).length > 24 || Array.from(to).length > 24) return limit
    const parsed = parseDecimalText(parts[tab ? 2 : 1]!, lang, {
      allowGrouping: false,
    })
    if (
      parsed.kind !== "valid" ||
      !/^\+?\d{1,12}(?:\.\d{0,4})?$/.test(parsed.value)
    )
      return invalid
    const amount = new Decimal(parsed.value)
    if (amount.isZero()) return invalid
    const source = account(from)
    const target = account(to)
    if (accounts.size > 24) return limit
    if (reaches(target, source))
      return { kind: "cycle", line: index + 1 } as const
    source.outgoing = source.outgoing.plus(amount)
    target.incoming = target.incoming.plus(amount)
    source.next.set(target, (source.next.get(target) ?? zero).plus(amount))
  }
  if (!accounts.size) return { kind: "empty" } as const
  const ordered = [...accounts.values()]
  for (const node of ordered) if (node.incoming.isZero()) setStage(node, 0)
  const last = Math.max(...ordered.map((n) => n.stage))
  if (last >= 6) return limit
  const options = { useGrouping: false, maximumFractionDigits: 4 } as const
  const normal = new Intl.NumberFormat(lang, options)
  const signed = new Intl.NumberFormat(lang, {
    ...options,
    signDisplay: "exceptZero",
  })
  const format = (n: Decimal) => normal.format(n.toFixed() as `${number}`)
  const nodes = ordered.map(({ id, name, incoming, outgoing, stage }) => {
    const value = Decimal.max(incoming, outgoing)
    return {
      id,
      name,
      stage: outgoing.isZero() ? last : stage,
      value: value.toNumber(),
      label: format(value),
      incoming: format(incoming),
      outgoing: format(outgoing),
      net: signed.format(incoming.minus(outgoing).toFixed() as `${number}`),
      mismatch:
        !incoming.isZero() && !outgoing.isZero() && !incoming.eq(outgoing),
    }
  })
  const flows = ordered.flatMap((source) =>
    Array.from(source.next, ([target, amount]) => ({
      source: source.id,
      target: target.id,
      value: amount.toNumber(),
      label: format(amount),
    }))
  )
  return { kind: "valid", nodes, flows, last } as const
}

export type Diagram = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
