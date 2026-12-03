import { useId, useMemo, useState } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ChevronLeft, ChevronRight } from "@workspace/ui/icons"
import type { Messages } from "./types"

const pageSize = 84

export function GlyphGrid({
  points,
  family,
  lang,
  messages: m,
}: {
  points: Uint32Array
  family: string
  lang: string
  messages: Messages
}) {
  const [query, setQuery] = useState("")
  const [page, setPage] = useState(0)
  const searchId = useId()
  const number = new Intl.NumberFormat(lang)
  const filtered = useMemo(() => {
    const search = query.trim()
    if (!search) return points
    const codePoint = /^U\+([0-9A-F]{1,6})$/i.exec(search)
    const wanted = codePoint
      ? new Set([Number.parseInt(codePoint[1]!, 16)])
      : new Set(Array.from(search, (character) => character.codePointAt(0)!))
    return points.filter((point) => wanted.has(point))
  }, [points, query])
  const first = page * pageSize
  const last = Math.min(first + pageSize, filtered.length)
  const range = m.range
    .replace("{first}", number.format(first + 1))
    .replace("{last}", number.format(last))
    .replace("{total}", number.format(filtered.length))

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="w-full space-y-1.5 min-[480px]:w-auto">
          <label className="text-sm font-medium" htmlFor={searchId}>
            {m.search}
          </label>
          <Input
            id={searchId}
            type="search"
            dir="auto"
            placeholder={m.searchPlaceholder}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(0)
            }}
          />
        </div>
        {filtered.length > 0 && (
          <div className="flex items-center gap-1.5">
            <p role="status" className="me-1 text-sm text-muted-foreground">
              {range}
            </p>
            <Button
              size="icon-sm"
              variant="outline"
              aria-label={m.previous}
              title={m.previous}
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
            </Button>
            <Button
              size="icon-sm"
              variant="outline"
              aria-label={m.next}
              title={m.next}
              disabled={last === filtered.length}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight aria-hidden="true" className="rtl:rotate-180" />
            </Button>
          </div>
        )}
      </div>
      {filtered.length ? (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(3.8rem,1fr))] gap-1.5 sm:grid-cols-[repeat(auto-fill,minmax(4.3rem,1fr))]">
          {Array.from(filtered.subarray(first, last), (point) => {
            const code = `U+${point.toString(16).toUpperCase().padStart(4, "0")}`
            return (
              <li
                key={point}
                className="grid h-16 min-w-0 grid-rows-[1fr_auto] place-items-center rounded-md border p-1"
              >
                <span
                  dir="auto"
                  className="max-w-full overflow-hidden text-[1.65rem] leading-tight"
                  style={{ fontFamily: family }}
                >
                  {String.fromCodePoint(point)}
                </span>
                <code
                  dir="ltr"
                  className="text-[0.65rem] text-muted-foreground"
                >
                  {code}
                </code>
              </li>
            )
          })}
        </ul>
      ) : (
        <p
          role="status"
          className="rounded-lg border px-4 py-8 text-center text-sm text-muted-foreground"
        >
          {points.length ? m.noMatches : m.noGlyphs}
        </p>
      )}
    </div>
  )
}
