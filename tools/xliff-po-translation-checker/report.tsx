import { useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { Button } from "@workspace/ui/components/ui/button"
import { Check, Download, TriangleAlert } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import {
  issueTypes,
  type Catalog,
  type Finding,
  type IssueType,
} from "./core/catalog"
import type { UiMessages } from "./messages"

const pageSize = 25

function location({ entry }: Finding, m: UiMessages) {
  const part =
    typeof entry.location === "number"
      ? m.line.replace("{line}", String(entry.location))
      : entry.location
  return entry.plural === undefined
    ? part
    : part + " · " + m.plural.replace("{index}", String(entry.plural))
}

function download(catalog: Catalog, name: string, m: UiMessages) {
  const rows = catalog.findings.map((finding) => [
    location(finding, m),
    m[finding.type],
    finding.details.join(", "),
    finding.entry.source,
    finding.entry.target,
  ])
  const headers = [m.location, m.issue, m.details, m.source, m.target]
  const csv =
    "\uFEFF" + writeCsv(headers, rows, /^(?:\s*[=+\-@＝＋－＠]|[\t\r\n])/u)
  downloadBlob(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
    name.replace(/\.(?:xlf|xliff|po)$/i, "") + "-findings.csv"
  )
}

export default function Report({
  catalog,
  name,
  m,
  lang,
}: {
  catalog: Catalog
  name: string
  m: UiMessages
  lang: string
}) {
  const [filter, setFilter] = useState<IssueType | "all">("all")
  const [page, setPage] = useState(0)
  const numbers = new Intl.NumberFormat(lang)
  const count = numbers.format(catalog.findings.length)
  const counts = new Map<IssueType, number>()
  for (const { type } of catalog.findings)
    counts.set(type, (counts.get(type) ?? 0) + 1)
  const filtered =
    filter === "all"
      ? catalog.findings
      : catalog.findings.filter((finding) => finding.type === filter)
  const start = page * pageSize
  return (
    <section
      aria-labelledby="translation-findings"
      className="min-w-0 overflow-hidden rounded-xl border bg-card text-card-foreground"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b p-4 sm:p-6">
        <div>
          <h2 id="translation-findings" className="text-lg font-semibold">
            {m.results}
          </h2>
          <dl className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <dt>{m.checked}</dt>
              <dd
                aria-live="polite"
                className="font-medium text-foreground tabular-nums"
              >
                {numbers.format(catalog.checked)}
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <dt>{m.findings}</dt>
              <dd
                aria-live="polite"
                className="font-medium text-foreground tabular-nums"
              >
                {count}
              </dd>
            </div>
          </dl>
        </div>
        {catalog.findings.length > 0 && (
          <Button
            onClick={() => download(catalog, name, m)}
            className="h-auto min-h-11 max-w-full whitespace-normal sm:min-h-8"
          >
            <Download data-icon="inline-start" aria-hidden="true" />
            {m.download}
          </Button>
        )}
      </div>
      {catalog.findings.length === 0 ? (
        <p className="flex items-center gap-2 p-4 text-sm sm:p-6" role="status">
          <Check className="size-4 shrink-0" aria-hidden="true" />
          {catalog.checked ? m.clean : m.empty}
        </p>
      ) : (
        <>
          {counts.size > 1 && (
            <div className="flex flex-wrap items-center gap-3 border-b bg-muted/25 px-4 py-3 sm:px-6">
              <label
                htmlFor="translation-finding-filter"
                className="text-sm font-medium"
              >
                {m.filter}
              </label>
              <select
                id="translation-finding-filter"
                className="min-h-11 max-w-full rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-9"
                value={filter}
                onChange={(event) => {
                  setFilter(event.currentTarget.value as typeof filter)
                  setPage(0)
                }}
              >
                <option value="all">
                  {m.all} ({count})
                </option>
                {issueTypes
                  .filter((type) => counts.has(type))
                  .map((type) => (
                    <option key={type} value={type}>
                      {m[type]} ({numbers.format(counts.get(type)!)})
                    </option>
                  ))}
              </select>
            </div>
          )}
          <ul className="divide-y">
            {filtered.slice(start, start + pageSize).map((finding, index) => (
              <li key={start + index} className="px-4 py-4 sm:px-6">
                <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                    <TriangleAlert
                      className="size-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                    {m[finding.type]}
                  </span>
                  <bdi className="font-mono text-xs wrap-anywhere text-muted-foreground">
                    {location(finding, m)}
                  </bdi>
                </div>
                {!!finding.details.length && (
                  <ul className="mb-3 flex flex-wrap gap-1.5">
                    {finding.details.map((detail, index) => (
                      <li
                        key={index}
                        className="max-w-full rounded bg-muted px-2 py-0.5"
                      >
                        <code dir="ltr" className="text-xs wrap-anywhere">
                          {detail}
                        </code>
                      </li>
                    ))}
                  </ul>
                )}
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div className="min-w-0">
                    <dt className="mb-1 text-xs font-medium text-muted-foreground">
                      {m.source}
                    </dt>
                    <dd
                      dir="auto"
                      className="rounded-md border bg-muted/30 px-3 py-2 text-sm wrap-anywhere whitespace-pre-wrap"
                    >
                      {finding.entry.source}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="mb-1 text-xs font-medium text-muted-foreground">
                      {m.target}
                    </dt>
                    <dd
                      dir="auto"
                      className="rounded-md border bg-muted/30 px-3 py-2 text-sm wrap-anywhere whitespace-pre-wrap"
                    >
                      {finding.entry.target || "—"}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          {filtered.length > pageSize && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 sm:px-6">
              <span
                className="text-sm text-muted-foreground tabular-nums"
                role="status"
              >
                {numbers.format(start + 1)}–
                {numbers.format(Math.min(start + pageSize, filtered.length))} /{" "}
                {numbers.format(filtered.length)}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="min-h-11 sm:min-h-0"
                  disabled={page === 0}
                  onClick={() => setPage(page - 1)}
                >
                  {m.previous}
                </Button>
                <Button
                  variant="outline"
                  className="min-h-11 sm:min-h-0"
                  disabled={start + pageSize >= filtered.length}
                  onClick={() => setPage(page + 1)}
                >
                  {m.next}
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  )
}
