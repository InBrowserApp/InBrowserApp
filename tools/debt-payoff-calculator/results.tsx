import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { strategies, type compare } from "./core/debts"
import type { Messages } from "./client"
export function Results({
  result,
  m,
  names,
  invalid,
  number,
  money,
  ready,
}: {
  result: ReturnType<typeof compare> | null
  m: Messages
  names: { label: string; name: string }[]
  invalid: boolean
  number: Intl.NumberFormat
  money: (n: bigint) => string
  ready: boolean
}) {
  const summary = result
    ? [
        [m.principal, money(result.principal)],
        [m.budget, money(result.budget)],
        ...(result.difference === null
          ? []
          : [
              [
                result.lower ? m.saved + " · " + m[result.lower] : m.difference,
                money(result.difference),
              ],
            ]),
      ]
    : []
  const plans = result
    ? strategies.map((key) => {
        const plan = result[key]
        const metrics = plan
          ? [
              [m.months, number.format(plan.months)],
              [m.interest, money(plan.interest)],
              [m.total, money(result.principal + plan.interest)],
            ]
          : []
        const payments =
          plan?.accounts.map((a, i) => ({
            ...names[i]!,
            first: money(a.first),
            last: number.format(a.last),
          })) ?? []
        return {
          key,
          hint: key === "snowball" ? m.small : m.high,
          metrics,
          payments,
        }
      })
    : []
  const copy = result
    ? [
        ...summary.map((line) => line.join(" — ")),
        ...plans.map((p) =>
          [
            "",
            m[p.key] + " · " + p.hint,
            ...p.metrics.map((line) => line.join(" — ")),
            ...(p.payments.length
              ? p.payments.map(({ label, name, first, last }) =>
                  [
                    [label, name].filter(Boolean).join(" · "),
                    m.first + " " + first,
                    m.last + " " + last,
                  ].join(" · ")
                )
              : [m.long]),
          ].join("\n")
        ),
      ].join("\n")
    : ""
  return (
    <section className="grid min-w-0 gap-4 rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">{m.results}</h2>
        <ToolCopyButton
          key={copy}
          value={copy}
          disabled={!ready}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.copyFailed}
          className="h-auto min-h-10 max-w-full whitespace-normal"
        />
      </div>
      <div aria-live="polite" className="min-w-0 rounded-lg bg-muted p-3">
        {result ? (
          <Stats entries={summary} />
        ) : (
          <p className="text-sm text-muted-foreground">
            {invalid ? "—" : m.empty}
          </p>
        )}
      </div>
      {plans.map(({ key, hint, metrics, payments }) => (
        <section key={key} className="grid min-w-0 gap-3 border-t pt-4">
          <h3 className="font-semibold">
            {m[key]}{" "}
            <span className="text-sm font-normal text-muted-foreground">
              · {hint}
            </span>
          </h3>
          {!metrics.length ? (
            <p role="alert" className="text-sm text-destructive">
              {m.long}
            </p>
          ) : (
            <>
              <Stats entries={metrics} />
              <table className="w-full text-sm tabular-nums">
                <thead>
                  <tr className="border-b text-muted-foreground">
                    {[m.debts, m.first, m.last].map((t) => (
                      <th
                        key={t}
                        className="py-1.5 text-end align-bottom font-medium first:text-start"
                      >
                        {t}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {payments.map(({ label, name, first, last }) => (
                    <tr key={label}>
                      <th
                        scope="row"
                        className="py-1.5 pe-2 text-start font-medium"
                      >
                        {label}
                        {name && (
                          <>
                            {" "}
                            · <bdi>{name}</bdi>
                          </>
                        )}
                      </th>
                      <td className="text-end whitespace-nowrap">
                        <bdi dir="ltr">{first}</bdi>
                      </td>
                      <td className="ps-2 text-end">{last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </section>
      ))}
    </section>
  )
}
function Stats({ entries }: { entries: string[][] }) {
  return (
    <dl className="flex flex-wrap gap-3">
      {entries.map(([label, value]) => (
        <div
          key={label}
          className="flex min-w-[min(100%,7rem)] grow flex-col justify-between gap-1"
        >
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="text-lg font-semibold tabular-nums">
            <bdi dir="ltr">{value}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  )
}
