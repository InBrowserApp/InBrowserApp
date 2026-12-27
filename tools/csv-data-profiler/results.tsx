import { useMemo } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Download, ChevronDown } from "@workspace/ui/icons"
import { profile, report } from "./core/profile"
import type { Messages } from "./client"
import { actions, panel } from "./style"

const grid =
  "grid grid-cols-3 items-start gap-2 md:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]"
const metrics = ["blanks", "distinct", "once"] as const

export function Results({
  m,
  records,
  header,
  lang,
}: {
  m: Messages
  records: string[][]
  header: boolean
  lang: string
}) {
  const data = useMemo(() => profile(records, header), [records, header])
  const { rows, columns } = data
  const csv = report(data, ["#", m.name, m.rows, m.blanks, m.distinct, m.once])
  const count = new Intl.NumberFormat(lang)
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 3,
  })
  return (
    <section className={panel}>
      <div className={actions + " justify-between"}>
        <div className="grid gap-1">
          <h2 className="font-medium">{m.summary}</h2>
          <p
            role="status"
            className="flex flex-wrap gap-x-4 text-sm text-muted-foreground"
          >
            <span>
              {m.rows} <bdi>{count.format(rows)}</bdi>
            </span>
            <span>
              {m.columns} <bdi>{count.format(columns.length)}</bdi>
            </span>
          </p>
        </div>
        <div className={actions}>
          <ToolCopyButton
            key={csv}
            value={csv}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
          <Button
            size="sm"
            onClick={() =>
              downloadBlob(
                new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
                "column-summary.csv"
              )
            }
          >
            <Download />
            {m.download}
          </Button>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">{m.hint}</p>
      <div className="min-w-0 divide-y text-sm tabular-nums">
        <div
          aria-hidden="true"
          className="hidden grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))] gap-2 pb-2 text-muted-foreground md:grid"
        >
          <span>{m.name}</span>
          {metrics.map((k) => (
            <span key={k}>{m[k]}</span>
          ))}
        </div>
        {columns.map((column, i) => {
          const number = count.format(i + 1)
          return (
            <details key={i} className="group min-w-0">
              <summary
                className={
                  grid +
                  " cursor-pointer list-none rounded-sm py-3 hover:bg-muted/50 focus-visible:outline-2 [&::-webkit-details-marker]:hidden"
                }
              >
                <span className="col-span-3 flex min-w-0 items-center gap-2 font-medium md:col-span-1">
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground group-open:rotate-180" />
                  {column.label ? (
                    <>
                      <span className="text-muted-foreground">{number}</span>
                      <bdi
                        className="truncate group-open:max-h-28 group-open:overflow-auto group-open:whitespace-pre-wrap"
                        title={column.label}
                      >
                        {column.label}
                      </bdi>
                    </>
                  ) : (
                    m.column.replace("{n}", number)
                  )}
                </span>
                {metrics.map((k) => (
                  <span
                    key={k}
                    className="flex flex-wrap items-baseline gap-x-1"
                  >
                    <span className="w-full text-xs text-muted-foreground md:sr-only">
                      {m[k]}
                    </span>
                    <bdi>{count.format(column[k])}</bdi>
                    {k === "blanks" && (
                      <bdi className="text-xs text-muted-foreground">
                        ({percent.format(column.blanks / rows)})
                      </bdi>
                    )}
                  </span>
                ))}
              </summary>
              <div className="mb-3 grid max-w-2xl gap-2 rounded-lg bg-muted/50 p-3">
                <p className="font-medium">{m.frequent}</p>
                {column.top.length === 0 ? (
                  <p>{m.none}</p>
                ) : (
                  <dl className="grid gap-2">
                    {column.top.map(([value, n]) => (
                      <div
                        className="flex items-start justify-between gap-3"
                        key={value}
                      >
                        <dt
                          className="max-h-40 min-w-0 overflow-auto font-mono whitespace-pre-wrap"
                          dir="auto"
                        >
                          {JSON.stringify(value)}
                        </dt>
                        <dd>{count.format(n)}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </details>
          )
        })}
      </div>
    </section>
  )
}
