import { SCALE, type Group } from "./core/plot"
import type { Messages } from "./client"

const stats = [
  "count",
  "min",
  "q1",
  "median",
  "q3",
  "max",
  "bandwidth",
] as const

export function Values({
  groups,
  m,
  number,
  format,
  factor,
  lang,
}: {
  groups: Group[]
  m: Messages
  number: (n: number) => string
  format: (v: number) => string
  factor: number
  lang: string
}) {
  const bandwidth = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 5,
  }).format
  function value(g: Group, k: (typeof stats)[number]) {
    if (k === "count") return number(g.count)
    if (k === "bandwidth")
      return g.base ? bandwidth((g.base * factor) / SCALE) : "—"
    return format(g[k])
  }
  return (
    <section className="min-w-0 rounded-xl border bg-card p-4 lg:col-span-2">
      <h2 className="font-medium">{m.table}</h2>
      <div
        className="mt-3 overflow-x-auto"
        role="region"
        aria-label={m.table}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keep all statistics accessible by keyboard.
        tabIndex={0}
      >
        <table
          aria-label={m.table}
          className="w-full text-end text-sm tabular-nums max-lg:block [&_th]:p-2 [&_th]:font-medium"
        >
          <thead className="bg-muted max-lg:sr-only">
            <tr>
              <th scope="col" className="text-start">
                {m.group}
              </th>
              {stats.map((k) => (
                <th key={k} scope="col" className="text-end whitespace-nowrap">
                  {m[k]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-lg:grid max-lg:gap-3 md:max-lg:grid-cols-2 lg:divide-y">
            {groups.map((g) => (
              <tr key={g.name} className="max-lg:grid max-lg:content-start">
                <th scope="row" className="min-w-16 text-start max-lg:bg-muted">
                  <bdi>{g.name}</bdi>
                </th>
                {stats.map((k) => (
                  <td
                    key={k}
                    className="px-2 py-1 max-lg:flex max-lg:flex-wrap max-lg:justify-between max-lg:gap-x-2 lg:py-2"
                  >
                    <span
                      aria-hidden="true"
                      className="text-start text-muted-foreground lg:hidden"
                    >
                      {m[k]}
                    </span>
                    <bdi dir="ltr" className="whitespace-nowrap">
                      {value(g, k)}
                    </bdi>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
