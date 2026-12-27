import type { Messages } from "./client"
import type { Grid } from "./core/grid"
export function Values({
  result,
  m,
  number,
  format,
}: {
  result: Grid
  m: Messages
  number: (n: number) => string
  format: (n: number) => string
}) {
  return (
    <details className="min-w-0 rounded-xl border bg-card p-4 lg:col-span-2">
      <summary className="cursor-pointer font-medium">
        {m.table} ·{" "}
        <bdi dir="ltr">
          {number(result.vertical.length)} × {number(result.horizontal.length)}
        </bdi>
      </summary>
      <div
        className="mt-3 overflow-auto"
        dir="ltr"
        role="region"
        aria-label={m.table}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Keep all columns accessible by keyboard.
        tabIndex={0}
      >
        <table
          aria-label={m.table}
          className="w-full text-end text-sm tabular-nums [&_th]:p-2 [&_th]:text-end [&_th]:font-medium"
        >
          <thead className="bg-muted">
            <tr>
              {[result.corner, ...result.horizontal].map((name, i) => (
                <th key={i} scope="col">
                  <bdi>{name}</bdi>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {result.grid.map((row, i) => (
              <tr key={i}>
                <th scope="row">
                  <bdi>{result.vertical[i]}</bdi>
                </th>
                {row.map((v, k) => (
                  <td key={k} className="p-2 whitespace-nowrap">
                    {v === null ? (
                      <>
                        <span aria-hidden="true">—</span>
                        <span className="sr-only">{m.missing}</span>
                      </>
                    ) : (
                      format(v)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  )
}
