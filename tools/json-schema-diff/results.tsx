import { useEffect, useMemo, useRef, useState } from "react"
import {
  ToolPanelCard,
  ToolPanelCardContent,
} from "@workspace/ui/components/tool/tool-panel-card"
import { Badge } from "@workspace/ui/components/ui/badge"
import { Button } from "@workspace/ui/components/ui/button"
import { CardHeader, CardTitle } from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import { Search } from "@workspace/ui/icons"
import { formatValue, type Change } from "./core/schema"
import type { Messages } from "./messages"

const filters = [
  "all",
  "required",
  "type",
  "enum",
  "properties",
  "other",
] as const
const pageSize = 50

function groupOf(change: Change) {
  return change.key === "reference" || change.key === "schema"
    ? "other"
    : change.key
}

function Value({
  label,
  values,
  translated,
}: {
  label: string
  values: string[]
  translated?: string
}) {
  return (
    <div className="min-w-0">
      <dt className="mb-1 text-xs font-medium text-muted-foreground">
        {label}
      </dt>
      <dd className="flex flex-wrap gap-1.5 text-sm">
        {translated ??
          values.map((value) => (
            <code
              key={value}
              dir="ltr"
              className="max-w-full rounded-sm bg-muted px-1.5 py-0.5 text-xs wrap-anywhere whitespace-pre-wrap"
            >
              {value}
            </code>
          ))}
      </dd>
    </div>
  )
}

function Details({
  change,
  messages: m,
}: {
  change: Change
  messages: Messages
}) {
  if (change.kind === "set") {
    return (
      <dl className="grid gap-3 sm:grid-cols-2">
        {change.added.length > 0 && (
          <Value label={m.added} values={change.added.map(formatValue)} />
        )}
        {change.removed.length > 0 && (
          <Value label={m.removed} values={change.removed.map(formatValue)} />
        )}
      </dl>
    )
  }
  return (
    <dl className="grid grid-cols-2 gap-3">
      {(["before", "after"] as const).map((side) => {
        const value = change[side]
        const translated =
          value === undefined
            ? m.unspecified
            : change.key === "schema" && typeof value === "object"
              ? m.object
              : undefined
        return (
          <Value
            key={side}
            label={m[side]}
            values={translated ? [] : [formatValue(value!)]}
            translated={translated}
          />
        )
      })}
    </dl>
  )
}

export function Results({
  changes,
  messages: m,
  lang,
}: {
  changes: Change[]
  messages: Messages
  lang: string
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("all")
  const [query, setQuery] = useState("")
  const [limit, setLimit] = useState(pageSize)
  const heading = useRef<HTMLHeadingElement>(null)
  const number = useMemo(() => new Intl.NumberFormat(lang), [lang])
  const counts = useMemo(() => {
    const totals = {
      all: changes.length,
      properties: 0,
      required: 0,
      type: 0,
      enum: 0,
      other: 0,
    }
    for (const change of changes) totals[groupOf(change)] += 1
    return totals
  }, [changes])
  const visibleFilters = filters.filter(
    (key) => (key !== "properties" && key !== "other") || counts[key] > 0
  )
  const shown = useMemo(() => {
    const term = query.trim().toLowerCase()
    return changes.filter(
      (change) =>
        (filter === "all" || filter === groupOf(change)) &&
        (change.pointer || m.root).toLowerCase().includes(term)
    )
  }, [changes, filter, query, m.root])
  useEffect(() => heading.current?.focus(), [])

  return (
    <ToolPanelCard>
      <CardHeader className="pb-3">
        <CardTitle>
          <h2 ref={heading} tabIndex={-1} className="w-fit">
            {m.results}
          </h2>
        </CardTitle>
      </CardHeader>
      <ToolPanelCardContent padding="none">
        {changes.length > 0 && (
          <>
            <div className="flex flex-wrap gap-2 px-3 pb-3 sm:px-4">
              {visibleFilters.map((key) => (
                <Button
                  type="button"
                  key={key}
                  aria-pressed={filter === key}
                  variant={filter === key ? "secondary" : "ghost"}
                  size="sm"
                  className="min-h-10"
                  onClick={() => {
                    setFilter(key)
                    setLimit(pageSize)
                  }}
                >
                  {m[key]}{" "}
                  <bdi className="text-xs text-muted-foreground tabular-nums">
                    {number.format(counts[key])}
                  </bdi>
                </Button>
              ))}
            </div>
            <div className="border-y bg-muted/20 px-3 py-2.5 sm:px-4">
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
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
            </div>
          </>
        )}
        {shown.length > 0 ? (
          <ul role="list" className="divide-y">
            {shown.slice(0, limit).map((change) => (
              <li
                key={`${change.key}:${change.pointer}`}
                className="grid gap-3 px-3 py-3.5 sm:px-4 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-5"
              >
                <div className="min-w-0">
                  <Badge variant="outline">{m[change.key]}</Badge>
                  <p className="mt-1.5 text-sm wrap-anywhere">
                    {change.pointer ? (
                      <bdi dir="ltr" className="font-mono">
                        {change.pointer}
                      </bdi>
                    ) : (
                      m.root
                    )}
                  </p>
                </div>
                <Details change={change} messages={m} />
              </li>
            ))}
          </ul>
        ) : (
          <p
            role="status"
            className="px-4 py-8 text-center text-sm text-muted-foreground"
          >
            {changes.length === 0
              ? m.same
              : counts[filter]
                ? m.noMatches
                : m.none}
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
