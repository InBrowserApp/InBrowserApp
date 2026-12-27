import type { ReactNode } from "react"
import { ToolCopyButton } from "./tool-copy-button"

const panel = "flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5"

export function RankTestResults({
  messages: m,
  output,
  countLabel,
  children,
}: {
  messages: {
    title: string
    method: string
    summary: string
    copy: string
    copied: string
    failed: string
  }
  output: {
    stats: string[][]
    warning: string
    head: string[]
    rows: string[][]
  } | null
  countLabel?: string
  children: ReactNode
}) {
  const copy =
    output &&
    [
      m.title,
      m.method,
      ...output.stats.map((row) => row.join("\t")),
      output.warning,
      m.summary,
      output.head.join("\t"),
      ...output.rows.map((row) => row.join("\t")),
    ].join("\n")
  return (
    <section className={panel}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-medium">{m.title}</h2>
        {copy && (
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-10 max-w-full whitespace-normal"
          />
        )}
      </div>
      <p className="text-sm text-muted-foreground">{m.method}</p>
      <div role="status" className="grid min-w-0 gap-3">
        {output ? (
          <dl className="divide-y">
            {output.stats.map(([label, value]) => (
              <div
                key={label}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-2"
              >
                <dt>{label}</dt>
                <dd dir="ltr" className="font-semibold tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          children
        )}
        {output?.warning && (
          <p className="text-sm text-muted-foreground">{output.warning}</p>
        )}
      </div>
      {output && (
        <div
          role="region"
          aria-label={m.summary}
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
          tabIndex={0}
          className="max-h-72 overflow-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring"
        >
          <table className="w-full text-end text-sm [overflow-wrap:normal] tabular-nums">
            <caption className="p-2 text-start font-medium">
              {m.summary}
            </caption>
            <thead className="bg-muted text-xs sm:text-sm">
              <tr>
                {output.head.map((label) => (
                  <th
                    key={label}
                    scope="col"
                    aria-label={label}
                    className="px-1 py-1.5 text-end first:text-start sm:px-1.5 lg:px-2"
                  >
                    {label === countLabel ? (
                      <abbr title={label}>n</abbr>
                    ) : (
                      label
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {output.rows.map(([label, ...values]) => (
                <tr key={label}>
                  <th
                    className="px-1 py-1.5 text-start font-normal sm:px-1.5 lg:px-2"
                    scope="row"
                  >
                    {label}
                  </th>
                  {values.map((value, i) => (
                    <td
                      key={i}
                      className="px-1 py-1.5 whitespace-nowrap sm:px-1.5 lg:px-2"
                    >
                      <bdi dir="ltr">{value}</bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
