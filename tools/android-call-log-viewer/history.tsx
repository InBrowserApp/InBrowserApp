import { useMemo, useState, useRef } from "react"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Download } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { previewCell } from "@workspace/record-csv/preview"
import { types, clock, csv, utc, type Call } from "./core/calls"
import type { Messages } from "./client"
const pageSize = 25
const action = "h-auto min-h-11 whitespace-normal"
const compact = (s: string) => s.replace(/[\s().+-]/g, "")
export default function History({
  calls,
  m,
  lang,
}: {
  calls: Call[]
  m: Messages
  lang: string
}) {
  const [query, setQuery] = useState("")
  const [type, setType] = useState("")
  const [page, setPage] = useState(0)
  const table = useRef<HTMLDivElement>(null)
  const num = new Intl.NumberFormat(lang).format
  const { matches, duration } = useMemo(() => {
    const text = query.trim().toLocaleLowerCase(lang)
    const digits = compact(text)
    // Older backups use negative caller ID codes, not phone digits.
    const code = /^-\d+$/.test(text)
    const matches = calls.filter(
      (c) =>
        (!type || c.kind === type) &&
        (code
          ? c.number === text
          : !text ||
            c.contact.toLocaleLowerCase(lang).includes(text) ||
            c.number.toLocaleLowerCase(lang).includes(text) ||
            (digits && compact(c.number).includes(digits)))
    )
    return {
      matches,
      duration: matches.reduce((sum, c) => sum + c.duration, 0),
    }
  }, [calls, query, type, lang])
  const pages = Math.ceil(matches.length / pageSize)
  function go(index: number) {
    setPage(index)
    table.current!.scrollTop = 0
  }
  const headers = [m.date, m.contact, m.type, m.length]
  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-3">
        <Input
          type="search"
          autoComplete="off"
          className="h-11"
          aria-label={m.search}
          placeholder={m.contact}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            go(0)
          }}
        />
        <select
          className="h-11 min-w-0 rounded-md border border-input bg-background px-3 text-sm"
          aria-label={m.type}
          value={type}
          onChange={(e) => {
            setType(e.target.value)
            go(0)
          }}
        >
          <option value="">{m.all}</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {m[t]}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <dl role="status" className="flex flex-wrap gap-x-8 gap-y-2">
          {[
            [m.total, num(matches.length)],
            [m.duration, clock(duration)],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-xl font-semibold tabular-nums">
                <bdi dir="ltr">{value}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        <Button
          className={action}
          disabled={!matches.length}
          onClick={() => downloadBlob(csv(matches), "calls.csv")}
        >
          <Download />
          {m.download}
        </Button>
      </div>
      <div
        ref={table}
        role="region"
        aria-label={m.total}
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling through the call history.
        tabIndex={0}
        className="max-h-96 overflow-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring"
      >
        {!matches.length ? (
          <p role="status" className="p-4 text-sm">
            {m.noMatches}
          </p>
        ) : (
          <table className="w-full table-fixed text-start text-sm">
            <thead className="sticky top-0 z-10 bg-muted max-sm:sr-only">
              <tr>
                {headers.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="p-3 text-start font-medium sm:first:w-[28%] sm:last:w-[18%]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {matches
                .slice(page * pageSize, (page + 1) * pageSize)
                .map((c, i) => (
                  <tr key={i} className="max-sm:grid max-sm:gap-2 max-sm:p-3">
                    {[
                      <bdi key="date" dir="ltr">
                        {utc(c).slice(0, 19).replace("T", " ")}
                      </bdi>,
                      <div key="contact">
                        {c.contact && (
                          <bdi className="block font-medium">
                            {previewCell(c.contact)}
                          </bdi>
                        )}
                        <bdi dir="ltr">{previewCell(c.number) || "—"}</bdi>
                      </div>,
                      m[c.kind] + (c.kind === "other" ? " · " + c.type : ""),
                      <bdi key="duration" dir="ltr">
                        {clock(c.duration)}
                      </bdi>,
                    ].map((cell, j) => (
                      <td
                        key={j}
                        className="min-w-0 align-top tabular-nums max-sm:flex max-sm:flex-wrap max-sm:justify-between max-sm:gap-1 sm:p-3"
                      >
                        <span
                          aria-hidden="true"
                          className="text-muted-foreground sm:hidden"
                        >
                          {headers[j]}
                        </span>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </div>
      {pages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button
            className={action}
            variant="outline"
            disabled={!page}
            onClick={() => go(page - 1)}
          >
            {m.previous}
          </Button>
          <bdi dir="ltr" role="status">
            {num(page + 1)} / {num(pages)}
          </bdi>
          <Button
            className={action}
            variant="outline"
            disabled={page + 1 === pages}
            onClick={() => go(page + 1)}
          >
            {m.next}
          </Button>
        </div>
      )}
      {!!matches.length && (
        <p className="text-sm text-muted-foreground">{m.note}</p>
      )}
    </>
  )
}
