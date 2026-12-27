import { writeCsv } from "@workspace/record-csv"
import type { Agreement } from "./core/agreement"
import type { Messages } from "./client"

function pairHeaders(m: Messages, direction: string) {
  return [m.line, "A", "B", m.average, direction]
}

function pairValues(p: Agreement["points"][number]) {
  return [p.a, p.b, p.mean, p.difference]
}

export function csv(result: Agreement, m: Messages, direction: string) {
  const { points, bias, sd, lower, upper } = result
  const contents = writeCsv(
    [...pairHeaders(m, direction), m.bias, m.sd, m.lower, m.upper, m.outside],
    points.map((p) => [
      p.line,
      ...pairValues(p),
      bias,
      sd,
      lower,
      upper,
      Number(p.outside),
    ])
  )
  return new Blob(["\uFEFF", contents], { type: "text/csv;charset=utf-8" })
}

export function Results({
  result,
  m,
  direction,
  lang,
}: {
  result: Agreement
  m: Messages
  direction: string
  lang: string
}) {
  const number = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 8,
    useGrouping: false,
  }).format
  const { points, bias, sd, lower, upper, outside } = result
  const wide = [bias, sd, lower, upper].some((n) => number(n).length > 11)
  return (
    <section className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5 lg:col-span-2">
      <h2 className="font-medium">
        {m.limits}{" "}
        <bdi dir="ltr" className="whitespace-nowrap">
          ({direction})
        </bdi>
      </h2>
      <dl
        className={
          wide
            ? "grid gap-3 sm:grid-cols-3"
            : "grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 lg:grid-cols-6"
        }
      >
        {(
          [
            [m.pairs, points.length],
            [m.bias, bias],
            [m.sd, sd],
            [m.lower, lower],
            [m.upper, upper],
            [m.outside, outside.length],
          ] as const
        ).map(([key, value]) => (
          <div key={key} className="flex flex-col justify-between gap-1">
            <dt className="text-sm text-muted-foreground">{key}</dt>
            <dd className="font-medium tabular-nums">
              <bdi dir="ltr">{number(value)}</bdi>
            </dd>
          </div>
        ))}
      </dl>
      {sd === 0 && <p className="text-sm text-muted-foreground">{m.flat}</p>}
      {outside.length > 0 && (
        <div className="grid gap-2 border-t pt-3">
          <h3 className="flex items-center gap-2 text-sm font-medium">
            <span
              aria-hidden="true"
              className="size-3 rounded-full border-2 border-[#ac431d] bg-[#145fb4] ring-2 ring-white ring-inset"
            />
            {m.outside}
          </h3>
          <div
            className="max-h-64 overflow-auto"
            role="region"
            aria-label={m.outside}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling of large tables.
            tabIndex={0}
          >
            <table
              className="w-full text-end text-sm tabular-nums max-sm:text-xs [&_td]:px-1 [&_td]:py-2 [&_th]:px-1 [&_th]:py-2 [&_th]:text-end [&_th]:font-medium"
              aria-label={m.outside}
            >
              <thead className="sticky top-0 bg-muted [&_th:last-child]:whitespace-nowrap">
                <tr>
                  {pairHeaders(m, direction).map((h) => (
                    <th key={h} scope="col">
                      <bdi dir="auto">{h}</bdi>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y whitespace-nowrap">
                {outside.map((p) => (
                  <tr key={p.line}>
                    <th scope="row">{number(p.line)}</th>
                    {pairValues(p).map((v, i) => (
                      <td key={i}>
                        <bdi dir="ltr">{number(v)}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  )
}
