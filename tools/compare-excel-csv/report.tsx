import { useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import type { Change, Differences, Issue } from "./core/compare"
import { selectClass } from "./input"
import type { Messages } from "./types"

const changes = ["added", "removed", "changed"] as const
const statuses = [...changes, "unchanged"] as const
const headings = ["status", "key", "column", "before", "after"] as const
const pageSize = 50
const issueLimit = 12

export function KeyIssues({
  issues,
  messages: m,
  lang,
}: {
  issues: Issue[]
  messages: Messages
  lang: string
}) {
  const number = new Intl.NumberFormat(lang)
  return (
    <div className="grid gap-2 rounded-lg border p-4 text-sm">
      <p role="alert" className="font-medium text-destructive">
        {m.keyIssues}
      </p>
      <ul className="grid gap-1">
        {issues.slice(0, issueLimit).map(({ kind, side, row, key }) => (
          <li key={`${side}-${row}`} className="wrap-anywhere">
            {m[side]} · {m.rowNumber} {number.format(row)} · {m[kind]}
            {key.trim() && (
              <>
                {" "}
                · <bdi>{key}</bdi>
              </>
            )}
          </li>
        ))}
      </ul>
      {issues.length > issueLimit && (
        <p className="text-muted-foreground">
          {m.moreIssues.replace("{count}", number.format(issueLimit))}
        </p>
      )}
    </div>
  )
}

export function Report({
  differences,
  messages: m,
  lang,
}: {
  differences: Differences
  messages: Messages
  lang: string
}) {
  const [filter, setFilter] = useState<"all" | Change>("all")
  const [page, setPage] = useState(0)
  const { counts, details } = differences
  const rows =
    filter === "all" ? details : details.filter((row) => row.change === filter)
  const pageCount = Math.ceil(rows.length / pageSize)
  const number = new Intl.NumberFormat(lang)

  function download() {
    const csv = writeCsv(
      headings.map((label) => m[label]),
      details.map(({ change, key, column, before, after }) => [
        m[change],
        key,
        column,
        before,
        after,
      ])
    )
    downloadBlob(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
      "comparison-report.csv"
    )
  }

  return (
    <Card className="min-w-0">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle role="status">{m.result}</CardTitle>
          {details.length > 0 && (
            <Button
              className="min-h-11 w-full sm:min-h-0 sm:w-auto"
              onClick={download}
            >
              <Download aria-hidden="true" />
              {m.download}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="grid min-w-0 gap-4">
        <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {statuses.map((status) => (
            <div
              key={status}
              className="rounded-md border bg-muted/25 px-3 py-2"
            >
              <dt className="text-xs wrap-anywhere text-muted-foreground">
                {m[status]}
              </dt>
              <dd className="text-lg font-semibold tabular-nums">
                {number.format(counts[status])}
              </dd>
            </div>
          ))}
        </dl>
        {details.length > 0 && (
          <select
            aria-label={m.status}
            className={`${selectClass} sm:max-w-xs`}
            value={filter}
            onChange={(event) => {
              setFilter(event.currentTarget.value as typeof filter)
              setPage(0)
            }}
          >
            {(["all", ...changes] as const).map((change) => (
              <option key={change} value={change}>
                {m[change]}
              </option>
            ))}
          </select>
        )}
        {rows.length ? (
          <div
            className="min-w-0 overflow-x-auto rounded-md border"
            role="region"
            aria-label={m.result}
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The scroll region must be keyboard reachable.
            tabIndex={0}
          >
            {/* oxlint-disable jsx-a11y/no-interactive-element-to-noninteractive-role -- Keep table semantics when narrow screens use grid layout. */}
            <table
              className="block w-full text-start text-sm sm:table"
              role="table"
            >
              <thead
                className="sr-only bg-muted/50 sm:not-sr-only sm:table-header-group"
                role="rowgroup"
              >
                <tr role="row">
                  {headings.map((label) => (
                    <th
                      key={label}
                      scope="col"
                      role="columnheader"
                      className="px-3 py-2 text-start font-medium"
                    >
                      {m[label]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="block sm:table-row-group" role="rowgroup">
                {rows
                  .slice(page * pageSize, (page + 1) * pageSize)
                  .map(({ change, key, column, before, after }, index) => (
                    <tr
                      key={index}
                      className="grid grid-cols-2 border-t align-top first:border-t-0 sm:table-row sm:first:border-t"
                      role="row"
                    >
                      <td
                        className="px-3 pt-3 font-medium text-muted-foreground sm:py-2 sm:text-foreground"
                        role="cell"
                      >
                        {m[change]}
                      </td>
                      {[key, column, before, after].map((value, cell) => (
                        <td
                          key={cell}
                          role="cell"
                          className={`min-w-0 px-3 py-2 wrap-anywhere whitespace-pre-wrap sm:max-w-72 sm:min-w-20 ${cell === 1 ? "col-span-2 bg-muted/35 font-medium sm:bg-transparent" : ""}`}
                        >
                          {cell >= 2 && (
                            <span
                              aria-hidden="true"
                              className="block text-xs text-muted-foreground sm:hidden"
                            >
                              {m[headings[cell + 1]!]}
                            </span>
                          )}
                          {value ? (
                            <bdi>{value}</bdi>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
              </tbody>
            </table>
            {/* oxlint-enable jsx-a11y/no-interactive-element-to-noninteractive-role */}
          </div>
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {details.length ? m.noFilteredChanges : m.noChanges}
          </p>
        )}
        {pageCount > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              variant="outline"
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              {m.previous}
            </Button>
            <p role="status" className="text-sm tabular-nums">
              {m.page
                .replace("{page}", number.format(page + 1))
                .replace("{total}", number.format(pageCount))}
            </p>
            <Button
              variant="outline"
              disabled={page + 1 === pageCount}
              onClick={() => setPage(page + 1)}
            >
              {m.next}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
