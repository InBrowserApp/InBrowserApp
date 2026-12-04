import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronRight, Search } from "@workspace/ui/icons"
import { Pager } from "./pager"
import { pageSize } from "./types"
import type { Category, Messages, Source } from "./types"

const categories: (Category | "all")[] = [
  "all",
  "request",
  "dns",
  "connection",
  "other",
]

export function SourceList({
  sources,
  hidden,
  number,
  onSelect,
  messages: m,
}: {
  sources: Source[]
  hidden: boolean
  number: Intl.NumberFormat
  onSelect: (key: string, focusIndex?: number) => void
  messages: Messages
}) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<Category | "all">("all")
  const [errorsOnly, setErrorsOnly] = useState(false)
  const [requestedPage, setPage] = useState(0)
  const scroll = useRef<HTMLDivElement>(null)
  const lastSource = useRef<HTMLButtonElement>(null)
  const term = useDeferredValue(search.trim().toLowerCase())
  const results = useMemo(
    () =>
      sources.filter(
        (source) =>
          (category === "all" || source.categories.includes(category)) &&
          (!errorsOnly || source.failures.length > 0) &&
          (!term ||
            [
              ...source.targets,
              source.type,
              ...source.failures.map(({ label }) => label),
              `#${source.id}`,
            ].some((value) => value?.toLowerCase().includes(term)))
      ),
    [sources, category, errorsOnly, term]
  )
  const page = Math.min(
    requestedPage,
    Math.max(Math.ceil(results.length / pageSize) - 1, 0)
  )
  const start = page * pageSize

  useEffect(() => {
    if (scroll.current) scroll.current.scrollTop = 0
  }, [page, term, category, errorsOnly])

  useEffect(() => {
    if (!hidden) lastSource.current?.focus()
  }, [hidden])

  return (
    <div className={hidden ? "hidden" : "flex min-h-0 flex-1 flex-col"}>
      {sources.length > 0 && (
        <div className="flex shrink-0 flex-wrap items-center gap-2 border-b px-3 py-2">
          <div
            dir={search ? "ltr" : undefined}
            className="relative min-w-40 flex-1 sm:max-w-80"
          >
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-2.5 top-2.5 size-4 text-muted-foreground"
            />
            <Input
              type="search"
              value={search}
              aria-label={m.search}
              placeholder={m.search}
              className="h-9 ps-8"
              onChange={(event) => {
                setSearch(event.target.value)
                setPage(0)
              }}
            />
          </div>
          <select
            value={category}
            aria-label={m.category}
            className="h-9 max-w-full rounded-md border bg-background px-2 text-sm"
            onChange={(event) => {
              setCategory(event.target.value as Category | "all")
              setPage(0)
            }}
          >
            {categories.map((value) => (
              <option key={value} value={value}>
                {m[value]}
              </option>
            ))}
          </select>
          <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 px-1 text-sm">
            <input
              type="checkbox"
              checked={errorsOnly}
              className="size-4 accent-primary"
              onChange={(event) => {
                setErrorsOnly(event.target.checked)
                setPage(0)
              }}
            />
            {m.errorsOnly}
          </label>
        </div>
      )}
      <div ref={scroll} className="min-h-0 flex-1 overflow-auto">
        {results.length ? (
          <ul aria-label={m.sources} className="divide-y">
            {results.slice(start, start + pageSize).map((source) => {
              const matched = (values: string[]) =>
                term
                  ? values.find((value) => value.toLowerCase().includes(term))
                  : undefined
              const target = matched(source.targets) ?? source.target
              const failure =
                source.failures.find(
                  ({ label }) => term && label.toLowerCase().includes(term)
                ) ?? source.failures[0]
              return (
                <li key={source.key}>
                  <button
                    type="button"
                    className="flex min-h-16 w-full min-w-0 items-center gap-3 px-3 py-2 text-start hover:bg-muted/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
                    onClick={(event) => {
                      lastSource.current = event.currentTarget
                      onSelect(source.key, failure?.index)
                    }}
                  >
                    <span className="grid min-w-0 flex-1 gap-1 sm:grid-cols-[minmax(0,1fr)_fit-content(40%)] sm:items-center sm:gap-3">
                      <span className="min-w-0">
                        {target && (
                          <bdi
                            dir="ltr"
                            className="line-clamp-2 block font-mono text-sm break-all"
                          >
                            {target}
                          </bdi>
                        )}
                        <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                          <bdi dir="ltr" className="font-mono break-all">
                            #{source.id} {source.type}
                          </bdi>
                          <span>
                            {m.events} {number.format(source.count)}
                          </span>
                        </span>
                      </span>
                      {failure && (
                        <span className="text-xs text-destructive sm:text-end">
                          <span className="sr-only">{m.failure} </span>
                          <bdi dir="ltr" className="font-mono break-all">
                            {failure.label}
                          </bdi>
                        </span>
                      )}
                    </span>
                    <ChevronRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground rtl:rotate-180"
                    />
                  </button>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="p-4 text-sm text-muted-foreground">
            {sources.length ? m.noMatches : m.empty}
          </p>
        )}
      </div>
      <Pager
        page={page}
        total={results.length}
        number={number}
        onPage={setPage}
        messages={m}
      />
    </div>
  )
}
