import {
  type ClipboardEvent,
  useCallback,
  useId,
  useRef,
  useState,
} from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { range } from "./core/counts"
import type english from "./messages/en.json"
export { parseCounts } from "./core/counts"

type Messages = Omit<
  typeof english,
  "less" | "greater" | "odds" | "margin" | "two" | "total"
>
const blank = ["", "", "", ""]
const card = "grid min-w-0 gap-3 rounded-xl border bg-card p-4 sm:p-5"
const header = "flex flex-wrap items-center justify-between gap-2"

export function formatters(lang: string) {
  const show = (n: number) =>
    n.toLocaleString(lang, {
      maximumSignificantDigits: 9,
      notation: n > 0 && n < 1e-6 ? "scientific" : "standard",
    })
  function probability(tail: bigint, sum: bigint) {
    if (tail * 10n ** 12n < sum) return "< " + show(1e-12)
    // Scale first since the exact weights may exceed Number.MAX_VALUE.
    const p = Number((tail * 10n ** 24n) / sum) / 1e24
    const formatted = show(p)
    if (tail < sum && formatted === show(1)) return "> " + show(0.999999999)
    return formatted
  }
  return { show, probability }
}

export function CountTable({
  lang,
  messages: m,
  example,
  summarize,
}: {
  lang: string
  messages: Messages
  example: string[]
  summarize: (cells: string[]) => {
    stats?: string[][]
    error?: string
    invalid?: number
    note?: string
  }
}) {
  const [cells, setCells] = useState(blank)
  // Keep counts entered before the island hydrated.
  const attach = useCallback((table: HTMLTableElement | null) => {
    if (!table) return
    const values = Array.from(
      table.querySelectorAll("input"),
      (input) => input.value
    )
    if (values.some(Boolean)) setCells(values)
  }, [])
  const [badPaste, setBadPaste] = useState(false)
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const empty = !badPaste && cells.every((v) => !v.trim())
  const {
    stats = [],
    error: issue,
    invalid,
    note = m.orientation,
  } = badPaste ? { error: m.shape } : summarize(cells)
  function update(values: string[]) {
    setBadPaste(false)
    setCells(values)
  }
  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    const text = e.clipboardData.getData("text/plain")
    if (!/[\n\r\t]/.test(text.replace(/(?:\r\n?|\n)$/, ""))) return
    e.preventDefault()
    const pasted = range(text)
    if (pasted) update(pasted)
    else setBadPaste(true)
  }
  const copy = stats.length
    ? [
        m.results,
        ...stats.map(
          ([label, value]) =>
            label +
            " — " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + value + "\u2069"
              : value)
        ),
        note,
      ].join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <section className={card}>
        <div className={header}>
          <h2 id={id} className="font-medium">
            {m.table}
          </h2>
          <Button
            size="sm"
            variant={empty ? "outline" : "ghost"}
            className="h-auto min-h-9 whitespace-normal"
            onClick={() => {
              update(empty ? example : blank)
              first.current!.focus()
            }}
          >
            {empty ? <BookOpen /> : <Eraser />}
            {empty ? m.example : m.clear}
          </Button>
        </div>
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
        <table
          ref={attach}
          aria-labelledby={id}
          dir="ltr"
          className="w-full table-fixed text-sm"
        >
          <thead>
            <tr>
              <td />
              <th scope="col" dir="auto" className="font-medium">
                {m.yes}
              </th>
              <th scope="col" dir="auto" className="font-medium">
                {m.no}
              </th>
            </tr>
          </thead>
          <tbody>
            {[m.groupA, m.groupB].map((group, row) => (
              <tr key={group}>
                <th
                  scope="row"
                  dir="auto"
                  className="pe-1 text-start font-medium"
                >
                  {group}
                </th>
                {[m.yes, m.no].map((label, col) => {
                  const i = row * 2 + col
                  return (
                    <td key={label} className="p-1">
                      <Input
                        ref={i === 0 ? first : undefined}
                        value={cells[i]}
                        inputMode="numeric"
                        autoComplete="off"
                        className={
                          cells[i]!.length > 6
                            ? "h-11 px-0 text-center text-xs tabular-nums sm:text-sm"
                            : "h-11 px-1 text-center tabular-nums"
                        }
                        aria-label={group + " · " + label}
                        aria-invalid={
                          !!issue && (invalid === undefined || invalid === i)
                        }
                        aria-describedby={
                          id + "hint" + (issue ? " " + id + "error" : "")
                        }
                        onChange={(e) =>
                          update(
                            cells.map((v, j) => (i === j ? e.target.value : v))
                          )
                        }
                        onPaste={handlePaste}
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
        {issue && (
          <p
            id={id + "error"}
            role="alert"
            className="text-sm text-destructive"
          >
            {issue}
          </p>
        )}
      </section>
      <section className={card}>
        <div className={header}>
          <h2 className="font-medium">{m.results}</h2>
          <ToolCopyButton
            key={copy}
            value={copy}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            className="h-auto min-h-9 whitespace-normal"
          />
        </div>
        <div aria-live="polite">
          {stats.length ? (
            <dl className="divide-y">
              {stats.map(([label, value]) => (
                <div
                  key={label}
                  aria-atomic="true"
                  className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-2 first:pt-0"
                >
                  <dt className="text-sm">{label}</dt>
                  <dd className="grow text-end font-semibold tabular-nums">
                    <bdi dir="ltr">{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-muted-foreground">
              {issue ? "—" : m.empty}
            </p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{note}</p>
      </section>
    </div>
  )
}
