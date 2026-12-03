import { useMemo, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Badge } from "@workspace/ui/components/ui/badge"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronDown, Search } from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"
import type { RequestDiff } from "./core/har"
import type { Messages } from "./messages"
import { formatNumbers, Metric } from "./metrics"

const filters = ["differences", "added", "removed", "all"] as const
const sorts = {
  duration: "slowest",
  transfer: "largest",
} as const
const pageSize = 50

type Sort = keyof typeof sorts

export function Results({
  rows,
  beforeCount,
  afterCount,
  lang,
  messages: m,
}: {
  rows: RequestDiff[]
  beforeCount: number
  afterCount: number
  lang: string
  messages: Messages
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("differences")
  const [sort, setSort] = useState<Sort>("duration")
  const [query, setQuery] = useState("")
  const [limit, setLimit] = useState(pageSize)
  const fmt = useMemo(() => formatNumbers(lang), [lang])
  const counts = useMemo(() => {
    let differences = 0
    let added = 0
    let removed = 0
    for (const row of rows) {
      if (row.kind !== "unchanged") differences += 1
      if (row.kind === "added") added += 1
      if (row.kind === "removed") removed += 1
    }
    return { differences, added, removed, all: rows.length }
  }, [rows])
  const ordered = useMemo(
    () =>
      rows
        .map((row, index) => ({ row, index }))
        .sort(
          (a, b) => (b.row[sort] ?? -Infinity) - (a.row[sort] ?? -Infinity)
        ),
    [rows, sort]
  )
  const shown = useMemo(() => {
    const term = query.trim().toLowerCase()
    return ordered.filter(({ row }) => {
      const include =
        filter === "all" ||
        filter === row.kind ||
        (filter === "differences" && row.kind !== "unchanged")
      return (
        include &&
        `${row.request.method} ${row.request.url}`.toLowerCase().includes(term)
      )
    })
  }, [filter, query, ordered])

  return (
    <ToolPanelCard>
      <CardHeader className="gap-2 pb-3">
        <CardTitle>
          <h2>{m.results}</h2>
        </CardTitle>
        <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          <span>{m.requests}</span>
          <span>
            {m.before}{" "}
            <bdi className="font-medium text-foreground">
              {fmt.number(beforeCount)}
            </bdi>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {m.after}{" "}
            <bdi className="font-medium text-foreground">
              {fmt.number(afterCount)}
            </bdi>
          </span>
        </p>
      </CardHeader>
      <ToolPanelCardContent padding="none">
        <div className="flex flex-wrap items-center gap-2 px-3 pb-3 sm:px-4">
          {filters.map((key) => (
            <Button
              key={key}
              type="button"
              variant={key === filter ? "secondary" : "ghost"}
              size="sm"
              className="min-h-10"
              aria-pressed={key === filter}
              onClick={() => {
                setFilter(key)
                setLimit(pageSize)
              }}
            >
              {m[key]}{" "}
              <bdi className="text-xs text-muted-foreground tabular-nums">
                {fmt.number(counts[key])}
              </bdi>
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 border-y bg-muted/20 px-3 py-2.5 sm:px-4">
          <div className="relative min-w-0 flex-1 basis-52">
            <Search
              className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              className="h-10 bg-background ps-8"
              aria-label={m.search}
              placeholder={m.search}
              value={query}
              onChange={(event) => {
                setQuery(event.currentTarget.value)
                setLimit(pageSize)
              }}
            />
          </div>
          <div className="relative max-w-full min-w-0">
            <select
              className="h-10 w-full appearance-none rounded-lg border border-input bg-background ps-3 pe-8 text-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              aria-label={m.sort}
              value={sort}
              onChange={(event) => {
                setSort(event.currentTarget.value as Sort)
                setLimit(pageSize)
              }}
            >
              {(Object.keys(sorts) as Sort[]).map((key) => (
                <option key={key} value={key}>
                  {m[sorts[key]]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute end-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
        </div>
        {shown.length ? (
          <ul role="list" className="divide-y">
            {shown.slice(0, limit).map(({ row, index }) => (
              <li
                key={index}
                className="grid gap-2.5 px-3 py-3.5 sm:px-4 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <bdi className="font-mono text-xs font-semibold">
                      {row.request.method}
                    </bdi>
                    <Badge
                      variant="outline"
                      className={cn(row.kind !== "unchanged" && "bg-muted/45")}
                    >
                      {m[row.kind]}
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-sm wrap-anywhere">
                    <bdi dir="ltr">{row.request.url}</bdi>
                  </p>
                </div>
                <dl className="grid grid-cols-3 gap-2">
                  <Metric
                    label={m.duration}
                    before={row.before?.duration}
                    after={row.after?.duration}
                    delta={row.duration}
                    format={fmt.duration}
                    formatDelta={fmt.durationDelta}
                    labels={m}
                  />
                  <Metric
                    label={m.transfer}
                    before={row.before?.transfer}
                    after={row.after?.transfer}
                    delta={row.transfer}
                    format={fmt.transfer}
                    formatDelta={fmt.transferDelta}
                    labels={m}
                  />
                  <Metric
                    label={m.status}
                    before={row.before?.status}
                    after={row.after?.status}
                    format={fmt.number}
                    labels={m}
                  />
                </dl>
              </li>
            ))}
          </ul>
        ) : (
          <p
            role="status"
            className="px-4 py-9 text-center text-sm text-muted-foreground"
          >
            {filter === "differences" && counts.differences === 0
              ? m.same
              : m.noMatches}
          </p>
        )}
        {shown.length > limit && (
          <div className="border-t px-4 py-3 text-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => setLimit(limit + pageSize)}
            >
              {m.showMore}
            </Button>
          </div>
        )}
      </ToolPanelCardContent>
    </ToolPanelCard>
  )
}
