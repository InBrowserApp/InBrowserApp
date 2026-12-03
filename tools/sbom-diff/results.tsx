import { useRef, useState } from "react"
import { writeCsv } from "@workspace/record-csv"
import { Button } from "@workspace/ui/components/ui/button"
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  Check,
  Download,
  Minus,
  Plus,
} from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { kinds, type Change, type ChangeKind } from "./compare"
import type { Messages } from "./messages"

const glyph = {
  added: Plus,
  removed: Minus,
  upgraded: ArrowUp,
  downgraded: ArrowDown,
  changed: ArrowLeftRight,
}
const pageSize = 25

function save(changes: Change[], m: Messages) {
  const headers = [
    m.changes,
    m.component,
    m.identifier,
    m.oldVersion,
    m.newVersion,
  ]
  const rows = changes.map(({ kind, item, before, after }) => [
    m[kind],
    item.name,
    item.purl ?? "",
    before ?? "",
    after ?? "",
  ])
  const csv =
    "\uFEFF" + writeCsv(headers, rows, /^(?:\s*[=+\-@＝＋－＠]|[\t\r\n])/u)
  downloadBlob(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
    "sbom-diff.csv"
  )
}

export default function Results({
  changes,
  m,
  lang,
  swap,
}: {
  changes: Change[]
  m: Messages
  lang: string
  swap: () => void
}) {
  const [filter, setFilter] = useState<ChangeKind | "all">("all")
  const [page, setPage] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const number = new Intl.NumberFormat(lang)
  const counts = new Map<ChangeKind, number>()
  for (const { kind } of changes) counts.set(kind, (counts.get(kind) ?? 0) + 1)
  const filtered =
    filter === "all" ? changes : changes.filter(({ kind }) => kind === filter)
  const start = page * pageSize
  function movePage(next: number) {
    setPage(next)
    heading.current?.focus()
  }
  return (
    <section
      aria-labelledby="sbom-changes"
      className="min-w-0 overflow-hidden rounded-xl border bg-card text-card-foreground"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4 sm:p-6">
        <h2
          id="sbom-changes"
          tabIndex={-1}
          ref={heading}
          className="text-lg font-semibold"
        >
          {m.changes}{" "}
          <span
            className="text-sm font-medium text-muted-foreground tabular-nums"
            aria-live="polite"
          >
            ({number.format(changes.length)})
          </span>
        </h2>
        {changes.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className="h-auto min-h-11 max-w-full whitespace-normal sm:min-h-8"
              onClick={() => {
                setFilter("all")
                setPage(0)
                swap()
              }}
            >
              <ArrowLeftRight data-icon="inline-start" aria-hidden="true" />{" "}
              {m.swap}
            </Button>
            <Button
              className="h-auto min-h-11 max-w-full whitespace-normal sm:min-h-8"
              onClick={() => save(changes, m)}
            >
              <Download data-icon="inline-start" aria-hidden="true" />{" "}
              {m.download}
            </Button>
          </div>
        )}
      </div>
      {counts.size > 1 && (
        <div className="flex flex-wrap items-center gap-3 border-b bg-muted/25 px-4 py-3 sm:px-6">
          <label htmlFor="sbom-change-filter" className="text-sm font-medium">
            {m.filter}
          </label>
          <select
            id="sbom-change-filter"
            className="min-h-11 max-w-full rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-9"
            value={filter}
            onChange={(event) => {
              setFilter(event.currentTarget.value as typeof filter)
              setPage(0)
            }}
          >
            <option value="all">
              {m.all} ({number.format(changes.length)})
            </option>
            {kinds
              .filter((kind) => counts.has(kind))
              .map((kind) => (
                <option key={kind} value={kind}>
                  {m[kind]} ({number.format(counts.get(kind)!)})
                </option>
              ))}
          </select>
        </div>
      )}
      {changes.length === 0 ? (
        <p role="status" className="flex items-center gap-2 p-4 text-sm sm:p-6">
          <Check className="size-4 shrink-0" aria-hidden="true" /> {m.empty}
        </p>
      ) : (
        <ul className="divide-y">
          {filtered
            .slice(start, start + pageSize)
            .map(({ kind, item, before, after }, index) => {
              const Icon = glyph[kind]
              return (
                <li
                  key={start + index}
                  className="grid gap-3 px-4 py-4 sm:grid-cols-2 sm:items-center sm:px-6"
                >
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Icon className="size-3.5 shrink-0" aria-hidden="true" />{" "}
                      {m[kind]}
                    </p>
                    <bdi className="mt-1 block text-base font-semibold wrap-anywhere">
                      {item.name}
                    </bdi>
                    {item.purl && (
                      <bdi className="mt-1 block font-mono text-xs wrap-anywhere text-muted-foreground">
                        {item.purl}
                      </bdi>
                    )}
                  </div>
                  <dl className="grid min-w-0 grid-cols-2 gap-3">
                    <div className="min-w-0 rounded-md border bg-muted/30 px-3 py-2">
                      <dt className="text-xs text-muted-foreground">
                        {m.oldVersion}
                      </dt>
                      <dd className="mt-1 font-mono text-sm wrap-anywhere">
                        <bdi>{before ?? "—"}</bdi>
                      </dd>
                    </div>
                    <div className="min-w-0 rounded-md border bg-muted/30 px-3 py-2">
                      <dt className="text-xs text-muted-foreground">
                        {m.newVersion}
                      </dt>
                      <dd className="mt-1 font-mono text-sm wrap-anywhere">
                        <bdi>{after ?? "—"}</bdi>
                      </dd>
                    </div>
                  </dl>
                </li>
              )
            })}
        </ul>
      )}
      {filtered.length > pageSize && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 sm:px-6">
          <bdi
            className="text-sm text-muted-foreground tabular-nums"
            role="status"
          >
            {number.format(start + 1)}–
            {number.format(Math.min(start + pageSize, filtered.length))} /{" "}
            {number.format(filtered.length)}
          </bdi>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className="min-h-11 sm:min-h-0"
              disabled={page === 0}
              onClick={() => movePage(page - 1)}
            >
              {m.previous}
            </Button>
            <Button
              variant="outline"
              className="min-h-11 sm:min-h-0"
              disabled={start + pageSize >= filtered.length}
              onClick={() => movePage(page + 1)}
            >
              {m.next}
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}
