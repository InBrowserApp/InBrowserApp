/// <reference lib="es2023.intl" />
import type { Decimal } from "decimal.js"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import type { calculate, InputValues, Field } from "./comparison"
import type { Messages } from "./client"

type Result = NonNullable<ReturnType<typeof calculate>["result"]>
const line = "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
const pair = "grid gap-2 text-sm"
const label = "text-muted-foreground"

export function Results({
  lang,
  m,
  input,
  cash,
  result,
}: {
  lang: string
  m: Messages
  input: InputValues
  cash: boolean
  result: Result
}) {
  const formatter = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: Decimal) => formatter.format(n.toFixed(2) as `${number}`)
  const { years, final, first } = result
  const year = m.yearEnd.replace("{year}", final.year.toLocaleString(lang))
  const lead = final.difference.gt(0)
    ? m.buyAhead
    : final.difference.lt(0)
      ? m.rentAhead
      : m.equal
  const gap = final.difference.isZero() ? "" : money(final.difference.abs())
  const firstText = first ? first.toLocaleString(lang) : m.never
  const monthRows = [
    [m.renterStart, money(result.renterStart)],
    [m.rent, money(result.rent)],
    [m.payment, money(result.payment)],
    [m.owner, money(result.owner)],
  ] as const
  const endRows = [
    [m.sale, money(final.sale)],
    [m.selling, money(final.selling)],
    [m.balance, money(final.balance)],
    [m.net, money(final.net)],
    [m.ownerSavings, money(final.ownerSavings)],
  ] as const
  const heading = m.result + " · " + year
  const copy = [
    heading,
    [lead, gap].join(" ").trim(),
    [m.renting, money(final.renting)].join(" — "),
    [m.buying, money(final.buying)].join(" — "),
    [m.first, firstText].join(" — "),
    "",
    m.inputs,
    ...(Object.keys(input) as Field[])
      .filter((k) => !cash || (k !== "rate" && k !== "term"))
      .map((k) => m[k] + " — " + (input[k].trim() || "0")),
    "",
    m.monthly,
    ...monthRows.map((r) => r.join(" — ")),
    "",
    heading,
    ...endRows.map((r) => r.join(" — ")),
    "",
    [m.year, m.renting, m.buying].join("\t"),
    ...years.map((y) =>
      [y.year.toLocaleString(lang), money(y.renting), money(y.buying)].join(
        "\t"
      )
    ),
  ].join("\n")

  return (
    <section className="grid min-w-0 gap-5 rounded-xl border bg-muted/25 p-4 tabular-nums sm:p-5">
      <div className={line}>
        <h2 className="font-semibold">{heading}</h2>
        <ToolCopyButton
          key={copy}
          value={copy}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
          className="h-auto min-h-10 max-w-full whitespace-normal"
        />
      </div>
      <div className="grid gap-2" role="status">
        <strong className="text-xl tracking-tight sm:text-2xl">
          {lead} <bdi dir="ltr">{gap}</bdi>
        </strong>
        <dl className={pair}>
          {(["renting", "buying"] as const).map((k) => (
            <div className={line} key={k}>
              <dt>{m[k]}</dt>
              <dd dir="ltr" className="text-lg font-semibold">
                {money(final[k])}
              </dd>
            </div>
          ))}
          <div className={line}>
            <dt>{m.first}</dt>
            <dd className="font-medium">{firstText}</dd>
          </div>
        </dl>
      </div>
      <p className="text-sm text-muted-foreground">{m.method}</p>
      {(
        [
          [m.monthly, monthRows],
          [year, endRows],
        ] as const
      ).map(([title, rows]) => (
        <div key={title} className="grid gap-3 border-t pt-4">
          <h3 className="font-medium">{title}</h3>
          <dl className={pair}>
            {rows.map(([k, v]) => (
              <div className={line} key={k}>
                <dt className={label}>{k}</dt>
                <dd dir="ltr" className="font-medium">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      <details className="min-w-0 border-t">
        <summary className="cursor-pointer pt-4 pb-1 font-medium">
          {m.years}
        </summary>
        <table
          aria-label={m.years}
          className="mt-3 w-full table-fixed text-end text-sm"
        >
          <thead>
            <tr>
              <th className="w-1/5 py-2 text-start">{m.year}</th>
              <th className="px-1 text-end">{m.renting}</th>
              <th className="text-end">{m.buying}</th>
            </tr>
          </thead>
          <tbody>
            {years.map((y) => (
              <tr className="border-t" key={y.year}>
                <th scope="row" className="py-2 text-start font-medium">
                  {y.year.toLocaleString(lang)}
                </th>
                <td className="px-1">
                  <bdi dir="ltr">{money(y.renting)}</bdi>
                </td>
                <td>
                  <bdi dir="ltr">{money(y.buying)}</bdi>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  )
}
