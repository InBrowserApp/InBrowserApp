/// <reference lib="es2023.intl" />
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import type { calculate, Cycle } from "./core/cycle"
import type { Messages } from "./client"
export default function Report({
  lang,
  m,
  cycle,
  result,
}: {
  lang: string
  m: Messages
  cycle: Cycle
  result: ReturnType<typeof calculate>["result"]
}) {
  const number = new Intl.NumberFormat(lang).format
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: bigint) => currency.format(`${n}e-2` as `${number}`)
  const summary = result && [
    [m.result, money(result.interest)],
    [m.average, money(result.average)],
    [m.closing, money(result.closing)],
    [m.days, number(result.days)],
  ]
  const headers = [m.from, m.days, m.balance]
  const rows = result?.rows.map(
    (r) => [r.from, number(r.days), money(r.balance)] as const
  )
  const isolate = (value: string) =>
    lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  const copy =
    summary &&
    rows &&
    [
      isolate(cycle.start + " – " + cycle.end),
      ...[
        [m.apr, cycle.apr.trim()],
        [m.basis, number(cycle.basis)],
        ...summary,
      ].map(([label, value]) => label + " · " + isolate(value!)),
      isolate(headers.map(isolate).join(" | ")),
      ...rows.map((row) => isolate(row.join(" | "))),
    ].join("\n")
  return (
    <>
      <div role="status">
        {summary ? (
          <dl className="grid gap-3">
            {summary.map(([label, value], i) => (
              <div
                key={label}
                className={
                  i
                    ? "flex flex-wrap justify-between gap-1 border-t pt-3"
                    : "grid gap-2"
                }
              >
                <dt>{label}</dt>
                <dd
                  className={
                    i
                      ? "font-medium tabular-nums"
                      : "text-3xl font-semibold tabular-nums"
                  }
                >
                  <bdi dir="ltr">{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <>
            <h2 className="font-medium">{m.result}</h2>
            {!cycle.opening.trim() && (
              <p className="mt-3 text-sm text-muted-foreground">{m.empty}</p>
            )}
          </>
        )}
      </div>
      {rows && (
        <table className="w-full table-fixed text-end text-sm tabular-nums">
          <caption className="pb-2 text-start font-medium">
            {m.breakdown}
          </caption>
          <thead>
            <tr>
              {headers.map((v, i) => (
                <th
                  scope="col"
                  key={v}
                  className={
                    i === 0 ? "w-2/5 text-start" : i === 1 ? "w-1/5" : "w-2/5"
                  }
                >
                  {v}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([from, days, balance]) => (
              <tr key={from} className="border-t">
                <td className="py-2 text-start">
                  <bdi dir="ltr">{from}</bdi>
                </td>
                <td>{days}</td>
                <td>
                  <bdi dir="ltr">{balance}</bdi>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="text-sm text-muted-foreground">{m.note}</p>
      {copy && (
        <ToolCopyButton
          key={copy}
          value={copy}
          className="h-auto min-h-11 max-w-full whitespace-normal"
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
      )}
    </>
  )
}
