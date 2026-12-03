import { useId, useState } from "react"

import { Badge } from "@workspace/ui/components/ui/badge"
import { Button } from "@workspace/ui/components/ui/button"
import { BadgeCheck, FileCheck } from "@workspace/ui/icons"

import type { Finding, Location } from "./feed-types"
import type { Messages } from "./messages"
import type { Report } from "./validate"

function locationLabel(
  location: Location,
  number: Intl.NumberFormat,
  messages: Messages
) {
  return messages[location.kind].replace(
    `{${location.kind}}`,
    number.format(location.number)
  )
}

function issueMessage(
  finding: Finding,
  number: Intl.NumberFormat,
  messages: Messages
) {
  return messages[finding.code].split(/\{(\w+)\}/).map((part, index) => {
    if (index % 2 === 0) return part
    const value = finding.params?.[part]
    if (typeof value === "object") return locationLabel(value, number, messages)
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
  report: Report | null
  stale: boolean
  lang: string
  messages: Messages
}) {
  const headingId = useId()
  const [expanded, setExpanded] = useState<{ report: Report; count: number }>()
  const visible =
    expanded && expanded.report === report ? expanded.count : pageSize
  const number = new Intl.NumberFormat(lang)
  const errors = report?.findings.filter((issue) => !issue.warning) ?? []
  const warnings = report?.findings.filter((issue) => issue.warning) ?? []
  const summary = report?.findings.length
    ? `${messages.errors} ${number.format(errors.length)}. ${messages.warnings} ${number.format(warnings.length)}.`
    : messages.noIssues
  const prompt = stale ? messages.staleResults : messages.emptyResults

  return (
    <section
      aria-labelledby={headingId}
      className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3 rounded-xl border bg-card p-4 sm:p-5"
    >
      <h2 id={headingId} className="text-base font-semibold">
        {messages.results}
      </h2>
      <div
        className={
          report
            ? "sr-only"
            : "grid min-h-40 content-center justify-items-center gap-2 rounded-lg border border-dashed bg-muted/30 px-6 text-center text-sm text-muted-foreground"
        }
        role="status"
      >
        {!report && <FileCheck className="size-6" aria-hidden="true" />}
        <p>{report ? summary : prompt}</p>
      </div>
      {report && (
        <>
          <dl className="grid grid-cols-3 gap-2 rounded-lg border bg-muted/35 p-3 text-xs text-muted-foreground sm:p-4 sm:text-sm">
            {(
              [
                [messages.itemsChecked, report.checked],
                [messages.errors, errors.length],
                [messages.warnings, warnings.length],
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
          {report.findings.length ? (
            <ol className="divide-y">
              {[...errors, ...warnings]
                .slice(0, visible)
                .map((finding, index) => (
                  <li
                    key={index}
                    className="grid min-w-0 gap-1.5 py-2.5 text-sm"
                  >
                    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-medium">
                        {finding.location
                          ? locationLabel(finding.location, number, messages)
                          : messages.feed}
                      </span>
                      <Badge
                        variant={finding.warning ? "secondary" : "destructive"}
                      >
                        {finding.warning ? messages.warning : messages.error}
                      </Badge>
                      {finding.id && (
                        <bdi className="min-w-0 text-xs [overflow-wrap:anywhere] text-muted-foreground">
                          {finding.id}
                        </bdi>
                      )}
                    </div>
                    <p className="[overflow-wrap:anywhere] text-muted-foreground">
                      {finding.field && (
                        <>
                          <bdi className="font-mono text-foreground">
                            {finding.field}
                          </bdi>{" "}
                          ·{" "}
                        </>
                      )}
                      {issueMessage(finding, number, messages)}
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
          {visible < report.findings.length && (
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
      )}
    </section>
  )
}
