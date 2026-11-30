import { useDeferredValue, useId, useMemo, useRef, useState } from "react"

import { Button } from "@workspace/ui/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/ui/card"
import { Input } from "@workspace/ui/components/ui/input"
import {
  Braces,
  ChevronLeft,
  ChevronRight,
  Search,
  TriangleAlert,
  X,
} from "@workspace/ui/icons"
import { cn } from "@workspace/ui/lib/utils"

import { searchJsonLines, type JsonLine } from "../core/json-lines"
import type Messages from "../messages/en.json"
import { RecordRow } from "./record-row"

const pageSize = 25

type RecordListProps = {
  messages: typeof Messages
  lang: string
  lines: JsonLine[]
  invalid: JsonLine[]
  emptyFile: boolean
  busy: boolean
}

export function RecordList({
  messages: m,
  lang,
  lines,
  invalid,
  emptyFile,
  busy,
}: RecordListProps) {
  const headingId = useId()
  const searchInput = useRef<HTMLInputElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState("")
  const [errorsOnly, setErrorsOnly] = useState(false)
  const [page, setPage] = useState(0)
  const deferredQuery = useDeferredValue(query)
  const candidates = errorsOnly ? invalid : lines
  const matches = useMemo(
    () => searchJsonLines(candidates, deferredQuery),
    [candidates, deferredQuery]
  )
  const formatNumber = useMemo(() => new Intl.NumberFormat(lang).format, [lang])
  const currentPage = Math.min(
    page,
    Math.max(0, Math.ceil(matches.length / pageSize) - 1)
  )
  const hasPages = matches.length > pageSize
  const start = currentPage * pageSize
  const end = Math.min(start + pageSize, matches.length)

  function goToPage(nextPage: number) {
    setPage(nextPage)
    if (viewport.current) viewport.current.scrollTop = 0
  }

  function changeQuery(nextQuery: string) {
    setQuery(nextQuery)
    goToPage(0)
  }

  const emptyMessage =
    lines.length === 0
      ? emptyFile
        ? m.emptyFile
        : m.empty
      : candidates.length === 0
        ? m.noErrors
        : m.noMatches

  return (
    <Card
      role="region"
      aria-labelledby={headingId}
      aria-busy={busy || query !== deferredQuery}
      className={cn("min-w-0", !lines.length && "lg:self-stretch")}
    >
      <CardHeader>
        <CardTitle id={headingId} role="heading" aria-level={2}>
          {m.records}
        </CardTitle>
      </CardHeader>
      <CardContent className={cn("grid flex-1 gap-3", busy && "opacity-60")}>
        {lines.length > 0 && (
          <>
            <dl
              className="grid grid-cols-3 divide-x divide-border rounded-lg border border-border bg-muted/35"
              aria-live="polite"
            >
              {(
                [
                  [m.totalLines, lines.length, false],
                  [m.validLines, lines.length - invalid.length, false],
                  [m.invalidLines, invalid.length, invalid.length > 0],
                ] as const
              ).map(([label, count, hasErrors]) => (
                <div
                  key={label}
                  className="flex min-w-0 flex-col gap-0.5 p-2.5 sm:px-3"
                >
                  <dt className="text-xs wrap-anywhere text-muted-foreground">
                    {label}
                  </dt>
                  <dd
                    className={cn(
                      "font-mono text-lg font-semibold tabular-nums",
                      hasErrors && "text-destructive"
                    )}
                  >
                    {formatNumber(count)}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-2">
              <div className="relative min-w-36 flex-1">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  ref={searchInput}
                  aria-label={m.search}
                  placeholder={m.search}
                  value={query}
                  onChange={(event) => changeQuery(event.currentTarget.value)}
                  className="ps-8 pe-8"
                />
                {query && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label={m.clearSearch}
                    className="absolute end-1 top-1/2 -translate-y-1/2"
                    onClick={() => {
                      changeQuery("")
                      searchInput.current?.focus()
                    }}
                  >
                    <X aria-hidden="true" />
                  </Button>
                )}
              </div>
              <Button
                type="button"
                variant={errorsOnly ? "secondary" : "outline"}
                aria-pressed={errorsOnly}
                className="aria-pressed:border-primary/40 aria-pressed:bg-primary/10"
                onClick={() => {
                  setErrorsOnly(!errorsOnly)
                  goToPage(0)
                }}
              >
                <TriangleAlert aria-hidden="true" data-icon="inline-start" />
                {m.errorsOnly}
              </Button>
            </div>
          </>
        )}
        {matches.length ? (
          <div
            ref={viewport}
            className={cn(
              "overflow-auto rounded-lg border",
              end - start > 8 && "max-h-[28rem]"
            )}
          >
            {matches.slice(start, end).map((line) => (
              <RecordRow
                key={line.number}
                line={line}
                label={m.line.replace("{number}", formatNumber(line.number))}
                messages={m}
              />
            ))}
          </div>
        ) : (
          <div
            className={cn(
              "grid content-center justify-items-center gap-3 rounded-lg border border-dashed px-5 py-8 text-center text-sm text-muted-foreground",
              !lines.length && "min-h-36 lg:min-h-64"
            )}
          >
            {!lines.length && (
              <Braces
                aria-hidden="true"
                className="size-8 rounded-full bg-muted p-1.5"
              />
            )}
            <p role="status" className="max-w-64 leading-6">
              {emptyMessage}
            </p>
          </div>
        )}
        {matches.length > 0 && (hasPages || deferredQuery.trim()) && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <p aria-live="polite" className="tabular-nums">
              {m.range
                .replace("{start}", formatNumber(start + 1))
                .replace("{end}", formatNumber(end))
                .replace("{total}", formatNumber(matches.length))}
            </p>
            {hasPages && (
              <div className="flex flex-wrap gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 0}
                  onClick={() => goToPage(currentPage - 1)}
                >
                  <ChevronLeft
                    aria-hidden="true"
                    data-icon="inline-start"
                    className="rtl:rotate-180"
                  />
                  {m.previous}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={end === matches.length}
                  onClick={() => goToPage(currentPage + 1)}
                >
                  {m.next}
                  <ChevronRight
                    aria-hidden="true"
                    data-icon="inline-end"
                    className="rtl:rotate-180"
                  />
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
