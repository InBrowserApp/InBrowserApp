import { parseDecimalText } from "@workspace/localized-number"
export const fields = ["balance", "rate", "minimum"] as const
export type Field = (typeof fields)[number]
export type Row = Record<Field | "name", string>
type Debt = Record<Field, bigint>
type Problem = "rateError" | "amountError" | "positive"
export function parse(text: string, key: Field | "extra", lang: string) {
  const raw = text.trim()
  if (!raw) return key === "extra" ? 0n : null
  const rate = key === "rate"
  const places = rate ? 4 : 2
  const error = rate ? "rateError" : "amountError"
  const parsed =
    raw.length > 32 || /[eE]/.test(raw)
      ? null
      : parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed?.kind !== "valid" || parsed.value.startsWith("-")) return error
  const [units, fraction = ""] = parsed.value.split(".")
  if (fraction.length > places) return error
  const value = BigInt(units! + fraction.padEnd(places, "0"))
  if (rate ? value > 1_000_000n : value >= 100_000_000_000_000n) return error
  if (!value && (key === "balance" || key === "minimum")) return "positive"
  return value
}
// Annual percentage in ten-thousandths. Round each month's charge to cents.
function charge({ balance, rate }: Debt) {
  return (balance * rate + 6_000_000n) / 12_000_000n
}
export function read(row: Row, lang: string) {
  const errors: Partial<Record<Field, Problem | bigint>> = {}
  const debt = {} as Debt
  for (const key of fields) {
    const value = parse(row[key], key, lang)
    if (typeof value === "string") errors[key] = value
    else if (value !== null) debt[key] = value
  }
  if (!debt.balance || debt.rate === undefined || !debt.minimum)
    return { errors }
  const interest = charge(debt)
  if (debt.minimum < interest) {
    errors.minimum = interest
    return { errors }
  }
  return { errors, debt }
}
export const strategies = ["snowball", "avalanche"] as const
function simulate(
  debts: Debt[],
  budget: bigint,
  strategy: (typeof strategies)[number]
) {
  const accounts = debts.map((d) => ({ ...d, first: 0n, last: 0 }))
  // Sort references once so output rows stay in the user's input order.
  const order = [...accounts].sort((a, b) =>
    Number(strategy === "snowball" ? a.balance - b.balance : b.rate - a.rate)
  )
  let interest = 0n
  for (let months = 1; months <= 600; months++) {
    let available = budget
    function pay(account: (typeof accounts)[number], limit: bigint) {
      const amount = account.balance < limit ? account.balance : limit
      account.balance -= amount
      available -= amount
      if (months === 1) account.first += amount
      if (!account.balance && !account.last) account.last = months
    }
    for (const a of accounts) {
      const cost = charge(a)
      interest += cost
      a.balance += cost
      pay(a, a.minimum)
    }
    for (const a of order) {
      if (!available) break
      pay(a, available)
    }
    if (accounts.every((a) => a.last)) return { months, interest, accounts }
  }
  return null
}
export function compare(debts: Debt[], extra: bigint) {
  const principal = debts.reduce((s, d) => s + d.balance, 0n)
  const budget = debts.reduce((s, d) => s + d.minimum, extra)
  const snowball = simulate(debts, budget, "snowball")
  const avalanche = simulate(debts, budget, "avalanche")
  const diff =
    snowball && avalanche ? snowball.interest - avalanche.interest : null
  return {
    principal,
    budget,
    snowball,
    avalanche,
    difference: diff !== null && diff < 0n ? -diff : diff,
    lower: diff
      ? diff < 0n
        ? ("snowball" as const)
        : ("avalanche" as const)
      : null,
  }
}
