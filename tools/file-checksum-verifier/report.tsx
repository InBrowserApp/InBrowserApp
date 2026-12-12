import { useMemo, useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { Button } from "@workspace/ui/components/ui/button"
import { Card, CardContent } from "@workspace/ui/components/ui/card"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { Check, TriangleAlert, Download } from "@workspace/ui/icons"
import type { Props } from "./client"
import type { Report } from "./core/list"

const pageSize = 40
const statuses = ["matched", "different", "missing", "unreadable"] as const

export function BatchReport({
  report,
  lang,
  messages: m,
}: Props & { report: Report }) {
  const [issuesOnly, setIssuesOnly] = useState(false)
  const [visible, setVisible] = useState(pageSize)
  const number = new Intl.NumberFormat(lang)
  const { checks, unlisted } = report
  const { counts, issues } = useMemo(() => {
    const counts = { matched: 0, different: 0, missing: 0, unreadable: 0 }
    for (const item of checks) counts[item.status]++
    return {
      counts,
      issues: checks.filter((item) => item.status !== "matched"),
    }
  }, [checks])
  const rows = issuesOnly ? issues : checks
  function download() {
    const text = writeCsv(
      [m.path, m.algorithm, m.status, m.expected, m.computed],
      checks.map((c) => [
        c.path,
        c.algorithm,
        m[c.status],
        c.hex,
        c.computed ?? "",
      ]),
      /^\s*[=+@-]|^[\t\r\n]/
    )
    downloadBlob(
      new Blob(["\ufeff", text], { type: "text/csv;charset=utf-8" }),
      "checksum-report.csv"
    )
  }
  return (
    <Card className="min-w-0">
      <CardContent className="grid min-w-0 gap-4">
        <div role="status" className="grid gap-2">
          <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {statuses.map((key) => (
              <div
                key={key}
                className="flex min-w-0 flex-col justify-between gap-1 rounded-lg border bg-muted/25 p-3"
              >
                <dt className="text-sm wrap-anywhere text-muted-foreground">
                  {m[key]}
                </dt>
                <dd className="text-lg font-semibold tabular-nums">
                  {number.format(counts[key])}
                </dd>
              </div>
            ))}
          </dl>
          {unlisted > 0 && (
            <p className="text-sm text-muted-foreground">
              {m.unlisted.replace("{count}", number.format(unlisted))}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          {issues.length > 0 && (
            <label className="inline-flex min-h-9 items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={issuesOnly}
                onChange={(event) => {
                  setIssuesOnly(event.currentTarget.checked)
                  setVisible(pageSize)
                }}
              />
              {m.issuesOnly}
            </label>
          )}
          <Button
            variant="outline"
            className="h-auto min-h-11 whitespace-normal sm:ms-auto sm:min-h-9"
            onClick={download}
          >
            <Download aria-hidden="true" />
            {m.downloadReport}
          </Button>
        </div>
        <div className="min-w-0 divide-y rounded-lg border">
          {rows.slice(0, visible).map((item) => (
            <details
              className="min-w-0 px-3 py-2 text-sm"
              key={item.algorithm + "/" + item.path}
            >
              <summary className="cursor-pointer marker:text-muted-foreground">
                <span className="inline-flex w-[calc(100%-1.5rem)] flex-wrap items-center justify-between gap-x-4 gap-y-1 align-middle">
                  <bdi
                    className="min-w-0 font-mono wrap-anywhere whitespace-pre-wrap"
                    dir="ltr"
                  >
                    {item.path}
                  </bdi>
                  <span className="inline-flex flex-wrap items-center gap-2">
                    <bdi className="text-xs text-muted-foreground">
                      {item.algorithm}
                    </bdi>
                    {item.status === "matched" ? (
                      <Check
                        className="size-4 text-green-700 dark:text-green-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <TriangleAlert
                        className="size-4 text-destructive"
                        aria-hidden="true"
                      />
                    )}
                    {m[item.status]}
                  </span>
                </span>
              </summary>
              <dl className="mt-3 grid gap-1 bg-muted/25 p-2 text-xs">
                <dt>{m.expected}</dt>
                <dd className="font-mono wrap-anywhere select-all" dir="ltr">
                  {item.hex}
                </dd>
                {item.computed && (
                  <>
                    <dt className="mt-2">{m.computed}</dt>
                    <dd
                      className="font-mono wrap-anywhere select-all"
                      dir="ltr"
                    >
                      {item.computed}
                    </dd>
                  </>
                )}
              </dl>
            </details>
          ))}
        </div>
        {rows.length > visible && (
          <Button
            variant="outline"
            onClick={() => setVisible(visible + pageSize)}
          >
            {m.showMore}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
