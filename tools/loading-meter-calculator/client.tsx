import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Plus, Trash2 } from "@workspace/ui/icons"
import { initial, calculate, fields, format, type Row } from "./core/loading"
import type en from "./messages/en.json"
export type Messages = typeof en

const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"

export default function LoadingMeterCalculator({
  messages: m,
  lang,
}: {
  messages: Messages
  lang: string
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const [reference, setReference] = useState("240")
  const [rows, setRows] = useState<Row[]>([initial])
  const { invalidWidth, groups, total } = calculate(rows, reference, lang)
  const invalid = invalidWidth || groups.some((g) => g.errors.length)
  const summary = total
    ? ([
        [m.count, format(total.count, lang, 14)],
        [m.positions, format(total.positions, lang, 14)],
        [m.area, format(total.area, lang) + " m²"],
      ] as const)
    : []
  const value = total ? format(total.total, lang) + " LDM" : "—"
  const subtotals = groups.map((g) => (g.ldm ? format(g.ldm, lang) : "—"))
  const copy = total
    ? [
        m.total + ": " + value,
        m.reference + ": " + reference.trim() + " cm",
        ...summary.map(([key, v]) => key + ": " + v),
        "",
        [
          m.length + " (cm)",
          m.width + " (cm)",
          m.quantity,
          m.stack,
          "LDM",
        ].join("\t"),
        ...rows.map((r, i) =>
          [...fields.map((key) => r[key].trim()), subtotals[i]].join("\t")
        ),
      ].join("\n")
    : ""
  function update(next: Row[], focus: number) {
    setRows(next)
    requestAnimationFrame(() =>
      document.getElementById(id + focus + "quantity")?.focus()
    )
  }
  function input(
    key: keyof Row | "reference",
    value: string,
    bad: boolean,
    change: (s: string) => void,
    index?: number
  ) {
    const whole = key === "stack" || key === "quantity"
    return (
      <label
        key={key}
        className="grid min-w-0 content-end gap-2 text-sm font-medium"
      >
        <span>
          {m[key]}
          {!whole && " (cm)"}
        </span>
        <Input
          dir="ltr"
          id={id + (index ?? "") + key}
          inputMode={whole ? "numeric" : "decimal"}
          className="h-11 min-w-0 tabular-nums md:text-base"
          autoComplete="off"
          required
          aria-invalid={bad || !value.trim()}
          aria-describedby={bad || !value.trim() ? id + "status" : undefined}
          value={value}
          onChange={(e) =>
            change(e.target.value.replace(/\p{Bidi_Control}/gu, ""))
          }
        />
      </label>
    )
  }
  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <fieldset className={panel} disabled={!ready}>
        <div className={bar}>
          <h2 className="font-medium">{m.cargo}</h2>
          <Button
            variant="ghost"
            size="sm"
            className={action}
            onClick={() => {
              setReference("240")
              update([initial], 0)
            }}
          >
            {m.reset}
          </Button>
        </div>
        <div className="grid items-center gap-3 sm:grid-cols-[minmax(0,1fr)_2fr]">
          {input("reference", reference, invalidWidth, setReference)}
          <p className="text-sm text-muted-foreground">{m.hint}</p>
        </div>
        {rows.map((row, i) => {
          const group = groups[i]!
          function change(patch: Partial<Row>) {
            setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)))
          }
          const n = (i + 1).toLocaleString(lang)
          return (
            <fieldset
              aria-labelledby={id + i + "group"}
              key={i}
              className="grid min-w-0 gap-3 border-t pt-4"
            >
              <div className={bar}>
                <span id={id + i + "group"} className="text-sm font-medium">
                  {m.group.replace("{n}", n)}
                </span>
                <div className="flex items-center gap-2">
                  <bdi className="font-medium tabular-nums">
                    {group.ldm ? subtotals[i] + " LDM" : "—"}
                  </bdi>
                  {rows.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-10"
                      aria-label={m.remove.replace("{n}", n)}
                      onClick={() =>
                        update(
                          rows.filter((_, j) => j !== i),
                          Math.min(i, rows.length - 2)
                        )
                      }
                    >
                      <Trash2 />
                    </Button>
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {(["euro", "industrial"] as const).map((name) => {
                  const width = name === "euro" ? "80" : "100"
                  return (
                    <Button
                      key={name}
                      size="sm"
                      variant="outline"
                      className={action + " flex-wrap"}
                      onClick={() => change({ length: "120", width })}
                    >
                      {m[name]} <bdi dir="ltr">120 × {width}</bdi>
                    </Button>
                  )
                })}
              </div>
              <div className="grid min-w-0 grid-cols-2 items-end gap-3 sm:grid-cols-4">
                {fields.map((k) =>
                  input(
                    k,
                    row[k],
                    group.errors.includes(k),
                    (s) => change({ [k]: s }),
                    i
                  )
                )}
              </div>
            </fieldset>
          )
        })}
        <Button
          variant="outline"
          className={action}
          onClick={() => update([...rows, initial], rows.length)}
        >
          <Plus />
          {m.add}
        </Button>
      </fieldset>
      <div className={panel}>
        <div role="status" id={id + "status"} className="grid min-w-0 gap-2">
          <h2 className="font-medium">{m.total}</h2>
          <div className="text-3xl font-semibold tabular-nums">
            <bdi>{value}</bdi>
          </div>
          {total ? (
            <dl className="grid gap-3 border-t pt-4">
              {summary.map(([key, v]) => (
                <div key={key} className={bar}>
                  <dt className="text-sm text-muted-foreground">{key}</dt>
                  <dd className="font-medium tabular-nums">
                    <bdi>{v}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p
              className={
                invalid
                  ? "text-sm text-destructive"
                  : "text-sm text-muted-foreground"
              }
            >
              {invalid ? m.invalid : m.incomplete}
            </p>
          )}
        </div>
        <ToolCopyButton
          disabled={!ready}
          key={copy}
          value={copy}
          variant="default"
          size="default"
          className={action}
          copyLabel={m.copy}
          copiedLabel={m.copied}
          failedLabel={m.failed}
        />
        <p className="text-sm text-muted-foreground">{m.note}</p>
      </div>
    </div>
  )
}
