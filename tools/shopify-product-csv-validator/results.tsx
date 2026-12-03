import { useId, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import { Badge } from "@workspace/ui/components/ui/badge"
import { BadgeCheck, FileCheck } from "@workspace/ui/icons"

import type { Messages } from "./messages"
import type { Issue } from "./issues"
import type { Result } from "./validate"

function withParams(
  template: string,
  number: Intl.NumberFormat,
  params: Issue["params"]
) {
  return template.split(/\{(\w+)\}/).map((part, index) => {
    if (index % 2 === 0) return part
    const value = params?.[part]
    return (
      <bdi key={index}>
        {typeof value === "number" ? number.format(value) : value}
      </bdi>
    )
  })
}

const pageSize = 10

export function Results({
  report,
  stale,
  lang,
  messages,
}: {
  report: Result | null
  stale: boolean
  lang: string
  messages: Messages
}) {
  const [expanded, setExpanded] = useState<{ report: Result; count: number }>()
  const visible =
    expanded && expanded.report === report ? expanded.count : pageSize
  const headingId = useId()
  const number = new Intl.NumberFormat(lang)
  const warnings = report?.issues.filter((issue) => issue.warning).length ?? 0
  const errors = (report?.issues.length ?? 0) - warnings

  return (
    <section
      aria-labelledby={headingId}
      className="grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
    >
      <h2 id={headingId} className="text-base font-semibold">
        {messages.results}
      </h2>
      <p className="sr-only" role="status">
        {report &&
          (report.issues.length
            ? `${messages.errors} ${number.format(errors)}. ${messages.warnings} ${number.format(warnings)}.`
            : messages.noIssues)}
      </p>
      {report ? (
        <>
          <dl className="grid grid-cols-3 gap-2 rounded-lg border bg-muted/35 p-3 text-xs text-muted-foreground sm:p-4 sm:text-sm">
            {(
              [
                [messages.rowsChecked, report.checked],
                [messages.errors, errors],
                [messages.warnings, warnings],
              ] as const
            ).map(([label, count]) => (
              <div
                key={label}
                className="grid min-w-0 grid-rows-[1fr_auto] gap-1"
              >
                <dt className="[overflow-wrap:anywhere]">{label}</dt>
                <dd className="text-lg font-semibold text-foreground tabular-nums">
                  {number.format(count)}
                </dd>
              </div>
            ))}
          </dl>
          {report.issues.length ? (
            <ol className="divide-y">
              {report.issues.slice(0, visible).map((issue, index) => (
                <li key={index} className="grid gap-1.5 py-2.5 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">
                      {withParams(messages.row, number, { row: issue.row })}
                    </span>
                    <Badge
                      variant={issue.warning ? "secondary" : "destructive"}
                    >
                      {issue.warning ? messages.warning : messages.error}
                    </Badge>
                  </div>
                  <p className="[overflow-wrap:anywhere] text-muted-foreground">
                    {withParams(messages[issue.code], number, issue.params)}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="flex items-center gap-2 text-sm">
              <BadgeCheck className="size-4 shrink-0" aria-hidden="true" />
              {messages.noIssues}
            </p>
          )}
          {visible < report.issues.length && (
            <Button
              type="button"
              variant="outline"
              className="justify-self-start"
              onClick={() => setExpanded({ report, count: visible + pageSize })}
            >
              {messages.showMore}
            </Button>
          )}
        </>
      ) : (
        <div
          className="grid min-h-40 content-center justify-items-center gap-2 rounded-lg border border-dashed bg-muted/30 px-6 text-center text-sm text-muted-foreground"
          role="status"
        >
          <FileCheck className="size-6" aria-hidden="true" />
          <p>{stale ? messages.staleResults : messages.emptyResults}</p>
        </div>
      )}
    </section>
  )
}
