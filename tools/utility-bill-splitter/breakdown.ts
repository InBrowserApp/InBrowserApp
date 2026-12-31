import type { Period, Stay, split } from "./core/split"
import type english from "./messages/en.json"
function clean(raw: string) {
  const name = raw
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/\s+/gu, " ")
    .trim()
  return /[^\s\u2800\p{Default_Ignorable_Code_Point}]/u.test(name) ? name : ""
}
export function breakdown(
  result: ReturnType<typeof split>,
  bill: Period,
  stays: (Stay & Period)[],
  cents: bigint,
  lang: string,
  m: typeof english
) {
  const number = new Intl.NumberFormat(lang).format
  const person = (i: number) => m.person.replace("{n}", number(i + 1))
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const format = (n: bigint) => money.format(Number(n) / 100)
  const rows = stays.map((s, i) => ({
    name: clean(s.name) || person(i),
    days: result.counts[i]!,
    amount: result.shares[i]!,
    dates: s.start + " – " + s.end,
  }))

  if (result.vacant)
    rows.push({
      name: m.gap,
      days: result.vacant,
      amount: result.shares.at(-1)!,
      dates: "",
    })
  const rtl =
    lang === "ar" ||
    lang === "he" ||
    rows.some((r) => /[\p{Script=Hebrew}\p{Script=Arabic}]/u.test(r.name))
  const dates = (value: string) =>
    rtl && value ? "\u2066" + value + "\u2069" : value
  const copy = [
    m.total + " · " + format(cents),
    dates(bill.start + " – " + bill.end),
    m.hint,
    ...rows.map(
      (r) =>
        "• " +
        [
          rtl ? "\u2068" + r.name + "\u2069" : r.name,
          dates(r.dates),
          m.days + " · " + number(r.days),
          format(r.amount),
        ]
          .filter(Boolean)
          .join(" | ")
    ),
  ].join("\n")

  return { rows, copy, format }
}
