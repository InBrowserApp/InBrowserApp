import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { GearRow, grid } from "./gear-row"
import { Plus, Undo2 } from "@workspace/ui/icons"
import {
  blank,
  calculate,
  example,
  formatWeight,
  isBlank,
  readList,
  type Item,
  type Messages,
} from "./gear"

export type { Messages } from "./gear"
export default function BackpackingWeightCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const id = useId()
  const key = "backpacking-weight-calculator:" + lang
  const [rows, setRows] = useState([blank(0)])
  const [undo, setUndo] = useState<Item[]>()
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const next = useRef(1)
  useEffect(() => {
    try {
      const saved = readList(localStorage.getItem(key))
      if (saved) {
        setRows(saved)
        next.current = saved.length
      }
    } catch {
      setFailed(true)
    }
    setReady(true)
  }, [key])

  function change(items: Item[], reversible = false) {
    setUndo(reversible ? rows : undefined)
    setRows(items)
    try {
      if (isBlank(items)) localStorage.removeItem(key)
      else localStorage.setItem(key, JSON.stringify(items))
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }
  function focus(row: Item) {
    requestAnimationFrame(() => document.getElementById(id + row.id)?.focus())
  }
  const { lines, totals, invalid } = calculate(rows, lang)
  const empty = isBlank(rows)
  const weight = formatWeight(lang)
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
    .format
  const stats = (["loaded", "base", "supplies", "onBody"] as const).map(
    (k) => ({
      label: m[k],
      kg: totals ? weight(totals[k], "kg") : "—",
      lb: totals ? weight(totals[k], "lb") : "",
    })
  )
  const itemName = (i: number) => m.item + " " + (i + 1).toLocaleString(lang)
  const checklist = totals
    ? [
        ...rows.flatMap((r, i) =>
          lines[i]!.total
            ? [
                `☐ ${r.name.trim() || itemName(i)} · ${r.quantity} × ${r.weight} ${r.unit} · ${m[r.type]}`,
              ]
            : []
        ),
        "",
        ...stats.map((s) => s.label + " · " + s.kg + " / " + s.lb),
      ].join("\n")
    : ""

  return (
    <fieldset
      disabled={!ready}
      className="flex min-w-0 flex-col gap-4 text-sm [overflow-wrap:anywhere] [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal"
    >
      <section className="order-last grid min-w-0 gap-3 rounded-xl border bg-muted/30 p-4 md:order-first">
        <dl
          role="status"
          className="grid min-w-0 grid-cols-2 gap-4 tabular-nums md:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="row-span-3 grid min-w-0 grid-rows-subgrid gap-1"
            >
              <dt className="self-end text-muted-foreground">{s.label}</dt>
              <dd className="text-xl font-semibold sm:text-2xl">
                <bdi dir="ltr">{s.kg}</bdi>
              </dd>
              <dd className="text-muted-foreground">
                <bdi dir="ltr">{s.lb}</bdi>
              </dd>
            </div>
          ))}
        </dl>
        {invalid ? (
          <p className="text-destructive">{m.incomplete}</p>
        ) : (
          <ToolCopyButton
            key={checklist}
            value={checklist}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
            variant="default"
            className="justify-self-start"
          />
        )}
      </section>
      <div className="flex flex-wrap items-center justify-between gap-x-3">
        <h2 className="text-base font-medium">{m.list}</h2>
        <div className="flex flex-wrap items-center gap-2">
          {undo && (
            <Button variant="outline" onClick={() => change(undo)}>
              <Undo2 />
              {m.undo}
            </Button>
          )}
          {empty ? (
            <Button
              variant="outline"
              onClick={() => {
                const sample = example(m, lang)
                next.current = sample.length
                change(sample)
              }}
            >
              {m.example}
            </Button>
          ) : (
            <Button
              variant="ghost"
              onClick={() => {
                const first = blank(next.current++)
                change([first], true)
                focus(first)
              }}
            >
              {m.clear}
            </Button>
          )}
        </div>
      </div>
      <p className="text-muted-foreground">{m.hint}</p>
      <div>
        <div
          aria-hidden="true"
          className={grid + " hidden items-end pb-2 font-medium lg:grid"}
        >
          <span>{m.item}</span>
          <span>{m.quantity}</span>
          <span>{m.each}</span>
          <span>{m.type}</span>
        </div>
        {rows.map((row, i) => {
          const { total, error } = lines[i]!
          return (
            <GearRow
              key={row.id}
              row={row}
              prefix={id + row.id}
              index={(i + 1).toLocaleString(lang)}
              messages={m}
              total={total ? number(total.toNumber()) : ""}
              error={error}
              edit={(patch) =>
                change(rows.map((r) => (r === row ? { ...r, ...patch } : r)))
              }
              remove={
                empty
                  ? undefined
                  : () => {
                      const remaining =
                        rows.length === 1
                          ? [blank(next.current++)]
                          : rows.filter((r) => r !== row)
                      change(remaining, true)
                      focus(remaining[Math.min(i, remaining.length - 1)]!)
                    }
              }
            />
          )
        })}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="outline"
          onClick={() => {
            const row = blank(next.current++)
            change([...rows, row])
            focus(row)
          }}
        >
          <Plus />
          {m.add}
        </Button>
        {ready && (!empty || failed) && (
          <span className="text-muted-foreground">
            {failed ? m.unsaved : m.saved}
          </span>
        )}
      </div>
    </fieldset>
  )
}
